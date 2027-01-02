'use strict';

if (accountConfig.url && accountConfig.publishableKey.startsWith('sb_publishable_')) {
  const authReturn = /(?:[?&#]|^)(?:code|error|error_code)=/.test(location.search + location.hash);
  const sdk = document.createElement('script');
  sdk.src = 'vendor/supabase-2.121.0.js';
  sdk.onload = () => startAccounts(window.supabase.createClient(accountConfig.url,accountConfig.publishableKey,{
    auth:{flowType:'pkce',detectSessionInUrl:true,persistSession:true}
  }),{authReturn});
  sdk.onerror = () => flash('Account sign-in could not load. Your browser draft is still available.');
  document.head.append(sdk);
}

function startAccounts(client,{authReturn=false,preview=false}={}) {
  const accountDialog = document.createElement('dialog');
  accountDialog.id = 'account-dialog';
  accountDialog.setAttribute('aria-labelledby','account-title');
  document.body.append(accountDialog);
  const redirectTo = preview ? 'http://localhost/' : new URL('./',location.href).href;
  let user = null;
  let profile = null;
  let status = 'guest';
  let generation = 0;
  let revision = 0;
  let queued = null;
  let syncing = null;
  let syncError = '';
  let conflict = false;
  let guestEdited = false;
  let recovery = false;
  let emailVerified = false;
  let challenge = null;
  const interrupted = new Map();

  const control = (label,action,style='secondary',attributes='') => '<button type="button" class="button ' +
    style + '" data-account="' + action + '" ' + attributes + '>' + label + '</button>';
  const submit = label => '<button class="button primary" type="submit">' + label + '</button>';
  const note = () => '<p class="account-feedback" role="status" hidden></p>';
  const form = (mode,contents) => '<form class="editor" data-account-form="' + mode + '">' + contents + '</form>';
  const emailField = (address='',focus=false) => '<label>Email address<input name="email" type="email" autocomplete="email" value="' +
    escape(address) + '" placeholder="you@example.com" required' + (focus ? ' autofocus' : '') + '></label>';
  const password = (label,autocomplete) => '<label for="account-password">' + label + '</label>' +
    '<div class="account-password-field"><input id="account-password" name="password" type="password" autocomplete="' +
    autocomplete + '"' + (autocomplete === 'new-password' ? ' minlength="8"' : '') + ' required>' +
    control('Show','show-password','quiet','aria-label="Show password"') + '</div>';
  const google = '<button class="account-google" type="button" data-account="google">' +
    '<img width="18" src="google-g.png" alt=""><span>Continue with Google</span></button>';
  const displayName = () => profile?.nickname || 'Guest';

  function openAccount(title,inner) {
    if (mobileMenu.open) mobileMenu.close();
    accountDialog.innerHTML = '<div class="account-dialog-top"><span class="brand-icon" aria-hidden="true"></span>' +
      '<span class="account-wordmark">Vindelton</span>' +
      (preview ? '<span class="account-preview-label" title="Use a sample email and password">Preview</span>' : '') +
      control(icon('close'),'close','quiet','aria-label="Close account dialog"') + '</div>' +
      '<div class="account-dialog-content"><h2 id="account-title">' + title + '</h2>' +
      note() + inner + '</div>';
    if (!accountDialog.open) accountDialog.showModal();
    const first = accountDialog.querySelector('[autofocus]') || accountDialog.querySelector('#account-title');
    first.tabIndex = first.matches('h2') ? -1 : 0;
    first.focus();
  }
  function message(text,error=false) {
    const feedback = accountDialog.open && accountDialog.querySelector('.account-feedback');
    if (!feedback) { flash(text); return; }
    feedback.textContent = text;
    feedback.hidden = false;
    feedback.classList.toggle('error',error);
  }
  function authDialog(mode,address='') {
    const signup = mode === 'signup';
    const reset = mode === 'reset';
    const intro = reset ? 'Enter your email address to request a password reset code.' :
      signup ? 'Save your workspace and pick up on any device.' : '';
    openAccount(reset ? 'Reset your password' : signup ? 'Create your account' : 'Sign in to Vindelton',
      (intro ? '<p class="description account-intro">' + intro + '</p>' : '') +
      form(mode,emailField(address,reset) + (reset ? '' : password('Password',signup ? 'new-password' : 'current-password')) +
        (signup ? '<small>Use at least 8 characters.</small>' : '') +
        (!signup && !reset ? '<div class="account-forgot">' + control('Forgot password?','reset','quiet') + '</div>' : '') +
        submit(reset ? 'Send reset code' : signup ? 'Create account' : 'Sign in')) +
      '<div class="account-alternatives">' + (reset ? control('Back to sign in','signin','quiet') :
        '<span>' + (signup ? 'Already have an account?' : 'New to Vindelton?') + '</span>' +
        control(signup ? 'Sign in' : 'Create account',signup ? 'signin' : 'signup','quiet')) + '</div>' +
      (reset ? '' : '<div class="account-divider" aria-hidden="true"><span>or</span></div>' + google));
  }
  function showCode(type,address) {
    challenge = {type,address};
    const reset = type === 'recovery';
    openAccount(reset ? 'Enter your reset code' : 'Verify your email',form('code',
      '<p class="description">Enter the six-digit code for <strong>' + escape(address) + '</strong>.</p>' +
      (preview ? '<p class="description">Preview code <strong>123456</strong></p>' : '') +
      '<label>Verification code<input class="auth-code" name="code" type="text" inputmode="numeric" ' +
      'autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required autofocus placeholder="000000"></label>' +
      submit(reset ? 'Verify reset code' : 'Verify email')) +
      '<div class="account-alternatives">' + control('Resend code','resend-code','quiet') +
      control(reset ? 'Use another address' : 'Back to sign in',reset ? 'reset' : 'signin','quiet') + '</div>');
  }
  function authError(error,fallback) {
    if (error.code === 'invalid_credentials') return 'The email or password is incorrect. Try again or reset your password.';
    if (error.code === 'otp_expired') return 'That code is incorrect or has expired. Check your newest email or request another code.';
    if (error.code === 'weak_password' || error.code === 'same_password') return 'Choose a new password that meets the password requirements.';
    if (error.status === 429 || ['over_email_send_rate_limit','over_request_rate_limit'].includes(error.code)) {
      return 'Too many requests. Wait a minute before trying again.';
    }
    return fallback;
  }
  function onboarding() {
    openAccount('Set up your profile',form('profile',
      (emailVerified ? '<p class="account-confirmed" role="status">Email verified. Choose your username to finish.</p>' : '') +
      '<label>Username<input name="username" required minlength="3" maxlength="24" autocapitalize="none" ' +
      'autocomplete="username" spellcheck="false" pattern="[a-z][a-z0-9_]{2,23}" autofocus></label>' +
      '<p class="description">Use a lowercase letter first, then letters, numbers, or underscores. Your username is permanent.</p>' +
      '<label>What should we call you?<input name="nickname" required maxlength="60" autocomplete="nickname"></label>' +
      '<footer>' + submit('Finish setup') + '</footer>'));
  }
  function editNickname() {
    if (!profile) return;
    openAccount('What should we call you?',form('nickname',
      '<label>Nickname<input name="nickname" required maxlength="60" autocomplete="nickname" value="' +
      escape(profile.nickname) + '" autofocus></label><footer>' + submit('Save nickname') + '</footer>'));
  }
  function updatePassword() {
    openAccount('Choose a new password',form('password',password('New password','new-password') +
      '<footer>' + submit('Save password') + '</footer>'));
  }
  function guestSnapshot() {
    const raw = localStorage.getItem(storageKey);
    return {version:1,workspace:raw ? validate(JSON.parse(raw)) : cleanState(),
      photos:{avatar:readPhoto('avatar'),cover:readPhoto('cover')}};
  }
  function hasDraft() {
    try {
      const draft = guestSnapshot();
      return guestEdited || draft.photos.avatar || draft.photos.cover ||
        JSON.stringify(draft.workspace) !== JSON.stringify(validate(cleanState()));
    } catch { return false; }
  }
  function useWorkspace(snapshot) {
    if (snapshot && snapshot.version !== 1) throw new Error('Unsupported workspace version');
    state = snapshot ? validate(snapshot.workspace) : cleanState();
    for (const kind of ['avatar','cover']) {
      photos[kind] = validPhoto(snapshot?.photos?.[kind]) ? snapshot.photos[kind] : '';
    }
    startupIssue = '';
    openProjectId = '';
    pendingWeekSave = undefined;
    if (!Object.hasOwn(views,view) && view !== 'settings' && !areaFor(view)) view = 'overview';
  }
  function refreshAccountViews() {
    if (view === 'overview' || view === 'settings') render();
  }
  function syncBadge() {
    return conflict ? 'Changes on another device. Your edits are still in this tab.' :
      syncError || (queued ? 'Saving…' : revision ? 'Saved to account' : 'Ready to sync');
  }
  function refreshSync() {
    document.querySelectorAll('[data-account-sync]').forEach(node => {
      node.textContent = syncBadge();
      node.dataset.syncState = syncState();
    });
    document.querySelectorAll('[data-account="retry-sync"]').forEach(node => { node.hidden = !syncError || conflict; });
    document.querySelectorAll('[data-account="download-draft"],[data-account="load-cloud"]').forEach(node => {
      node.hidden = !conflict;
    });
  }
  function syncState() {
    if (conflict || syncError) return 'attention';
    if (!queued && revision) return 'saved';
    return 'pending';
  }
  function syncStatus() {
    return '<p class="description account-sync" data-account-sync data-sync-state="' + syncState() +
      '" role="status">' + escape(syncBadge()) + '</p>';
  }
  function syncControls() {
    return control('Retry save','retry-sync','quiet',syncError && !conflict ? '' : 'hidden') +
      control('Download my edits','download-draft','quiet',conflict ? '' : 'hidden') +
      control('Open saved workspace','load-cloud','quiet',conflict ? '' : 'hidden');
  }
  function accountPanel(isOverview) {
    let title, text, buttons;
    if (status === 'guest') {
      title = hasDraft() ? 'Save your workspace' : 'Try Vindelton as a guest';
      text = 'Guest work stays in this browser. Create an account to carry it to your other devices.';
      buttons = control('Create account','signup','primary') + control('Sign in','signin');
    } else if (status === 'loading' || status === 'error') {
      title = 'Workspace account';
      text = status === 'loading' ? 'Loading your saved workspace…' : 'Your workspace could not be loaded.';
      buttons = status === 'error' ? control('Retry','retry-load') + control('Sign out','signout','quiet') : '';
    } else if (!profile) {
      title = 'Finish setting up your account';
      text = 'Choose a permanent username and a nickname.';
      buttons = control('Set up profile','onboarding','primary') + control('Sign out','signout','quiet');
    } else if (isOverview) {
      if (revision || !hasDraft() || queued) return syncError || conflict ? '<div class="account-strip">' + syncStatus() + syncControls() + '</div>' : '';
      title = 'Bring your guest work with you';
      text = 'You have a guest draft in this browser. Copy it into your new account.';
      buttons = control('Import browser draft','import','primary');
    } else return '';
    return '<section class="account-strip"><div><h2>' + title + '</h2><p class="description">' + text +
      '</p></div><div class="account-actions">' + buttons + '</div></section>';
  }

  function accountSettings() {
    if (status !== 'ready' || !profile) return {notice:accountPanel(false)};
    const hasGoogle = user.identities?.some(identity => identity.provider === 'google');
    const hasEmail = user.identities?.some(identity => identity.provider === 'email');
    const actions = '<div class="account-actions settings-account-actions" role="group" aria-label="Account actions">' +
      control('Edit nickname','nickname') +
      (hasEmail ? control('Change password','change-password') : '') +
      (hasGoogle ? '' : control('Connect Google','link-google')) +
      control('Sign out','signout','quiet') + '</div>';
    const details = '<dl class="account-details"><div><dt>Username</dt><dd>@' + escape(profile.username) + '</dd></div>' +
      '<div><dt>Nickname</dt><dd>' + escape(profile.nickname) + '</dd></div>' +
      '<div><dt>Email address</dt><dd>' + escape(user.email || 'Unavailable') + '</dd></div>' +
      '<div><dt>Google sign-in</dt><dd class="account-google-state"><img width="16" height="16" src="google-g.png" alt="">' +
      (hasGoogle ? 'Connected' : 'Not connected') + '</dd></div></dl>';
    const recovery = '<div class="account-actions account-sync-actions">' + syncControls() +
      (!revision && !queued && hasDraft() ? control('Import browser draft','import') : '') + '</div>';
    const information = '<div class="settings-panel account-information">' +
      panel('Account information','briefcase',details + recovery,syncStatus()) + '</div>';
    return {actions,information};
  }

  async function loadAccount(nextUser,{discard=false}={}) {
    if (user && queued && !discard) interrupted.set(user.id,{snapshot:queued,revision});
    const request = ++generation;
    user = nextUser;
    profile = null;
    revision = 0;
    queued = null;
    conflict = false;
    syncError = '';
    status = nextUser ? 'loading' : 'guest';
    if (!nextUser) {
      recovery = false;
      emailVerified = false;
      try { useWorkspace(guestSnapshot()); } catch { useWorkspace(null); startupIssue = 'This browser’s draft could not be read.'; }
      render();
      return;
    }
    useWorkspace(null);
    render();
    const [profileResult,workspaceResult] = await Promise.all([
      client.from('vindelton_profiles').select('username,nickname').maybeSingle(),
      client.from('vindelton_workspaces').select('snapshot,revision').maybeSingle()
    ]);
    if (request !== generation) return;
    if (profileResult.error || workspaceResult.error) {
      status = 'error';
      render();
      return;
    }
    try {
      useWorkspace(workspaceResult.data?.snapshot);
      profile = profileResult.data;
      revision = workspaceResult.data?.revision ?? 0;
      const pending = interrupted.get(nextUser.id);
      if (pending && profile) {
        useWorkspace(pending.snapshot);
        queued = pending.snapshot;
        conflict = revision !== pending.revision;
        interrupted.delete(nextUser.id);
        if (!conflict) void flush();
      }
      status = 'ready';
    } catch {
      status = 'error';
    }
    render();
    if (status === 'ready') {
      if (recovery) updatePassword();
      else if (!profile) onboarding();
      else {
        if (accountDialog.open) accountDialog.close();
        if (emailVerified || authReturn) flash(emailVerified ? 'Email verified. You’re signed in.' : 'You’re signed in.');
      }
      authReturn = false;
    }
  }
  async function flush() {
    if (syncing) return syncing;
    if (!queued || conflict) return !queued;
    const request = generation;
    syncing = (async () => {
      syncError = '';
      while (queued && request === generation) {
        const snapshot = queued;
        const result = await client.rpc('vindelton_save_workspace',{
          expected_revision:revision,new_snapshot:snapshot
        });
        if (request !== generation) return false;
        if (result.error) {
          syncError = 'Could not save to your account. Retry before closing this tab.';
          break;
        }
        if (result.data === null) { conflict = true; break; }
        revision = result.data;
        if (queued === snapshot) queued = null;
      }
      return !queued;
    })();
    try { return await syncing; }
    catch {
      syncError = 'Could not save to your account. Retry before closing this tab.';
      return false;
    } finally {
      syncing = null;
      refreshSync();
    }
  }
  function persist(workspace,pictures) {
    if (status !== 'ready' || !profile) { flash('Finish account setup before saving.'); return false; }
    const snapshot = structuredClone({version:1,workspace,photos:pictures});
    if (new TextEncoder().encode(JSON.stringify(snapshot)).length > 11000000) {
      flash('This workspace is too large to sync. Remove some pictures and try again.');
      return false;
    }
    queued = snapshot;
    void flush();
    return true;
  }
  function downloadPending() {
    if (!queued) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify(queued)],{type:'application/json'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'vindelton-workspace-draft.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url),1000);
  }

  window.vindeltonAccounts = {
    displayName,ownsWorkspace:() => Boolean(user),persist,
    overview:() => accountPanel(true),settings:accountSettings,
    noteGuestEdit:() => { if (!user) guestEdited = true; }
  };
  render();
  client.auth.onAuthStateChange((event,session) => {
    const nextUser = session?.user || null;
    setTimeout(() => {
      if (event === 'PASSWORD_RECOVERY') recovery = true;
      if (event === 'INITIAL_SESSION' && authReturn && !nextUser) {
        authReturn = false;
        authDialog('signin');
        message('This sign-in link could not be used in this browser. Sign in directly or request a new code.',true);
      }
      if (nextUser?.id !== user?.id) void loadAccount(nextUser);
      else if (nextUser) {
        user = nextUser;
        if (recovery && status === 'ready') updatePassword();
      }
    },0);
  });
  window.addEventListener('online',() => { if (queued && !conflict) void flush(); });
  window.addEventListener('beforeunload',event => {
    if (!queued && !interrupted.size) return;
    event.preventDefault();
    event.returnValue = '';
  });
  document.addEventListener('click',async event => {
    const button = event.target.closest('[data-account]');
    if (!button) return;
    const action = button.dataset.account;
    try {
      if (['signup','signin','reset'].includes(action)) {
        const address = accountDialog.querySelector('[name="email"]')?.value || challenge?.address || '';
        challenge = null;
        authDialog(action,address);
      } else if (action === 'show-password') {
        const field = accountDialog.querySelector('[name="password"]');
        const visible = field.type === 'password';
        field.type = visible ? 'text' : 'password';
        button.textContent = visible ? 'Hide' : 'Show';
        button.setAttribute('aria-label',visible ? 'Hide password' : 'Show password');
      } else if (action === 'resend-code' && challenge) {
        const {type,address} = challenge;
        button.disabled = true;
        try {
          const result = type === 'recovery' ? await client.auth.resetPasswordForEmail(address,{redirectTo}) :
            await client.auth.resend({type:'signup',email:address});
          if (challenge?.address === address && challenge?.type === type) {
            message(result.error ? authError(result.error,'We couldn’t resend the code. Try again shortly.') :
              'If the address can receive a code, check your inbox for the latest email.',Boolean(result.error));
          }
        } finally { button.disabled = false; }
      } else if (action === 'close') accountDialog.close();
      else if (action === 'onboarding') onboarding();
      else if (action === 'nickname') editNickname();
      else if (action === 'retry-load') await loadAccount(user);
      else if (action === 'retry-sync') await flush();
      else if (action === 'download-draft') downloadPending();
      else if (action === 'load-cloud') {
        openAccount('Open saved workspace?', '<p class="description">Download your edits first if you want a copy. Opening the saved workspace discards the unsynced edits in this tab.</p>' +
          '<div class="account-actions">' + control('Cancel','close') + control('Open saved workspace','confirm-load-cloud','primary') + '</div>');
      } else if (action === 'confirm-load-cloud') {
        accountDialog.close();
        await loadAccount(user,{discard:true});
      } else if (action === 'google' || action === 'link-google') {
        if (!flushWeekNote() || (queued && !(await flush()))) { message('Save your pending edits before continuing.',true); return; }
        const result = action === 'google' ?
          await client.auth.signInWithOAuth({provider:'google',options:{redirectTo}}) :
          await client.auth.linkIdentity({provider:'google',options:{redirectTo}});
        if (result.error) message('Google sign-in could not start. Try again.',true);
      } else if (action === 'change-password') {
        openAccount('Change password',form('send-change',
          '<p class="description">Send a reset code to ' + escape(user.email) + ' to change your password.</p>' +
          submit('Send reset code')));
      } else if (action === 'import' && user && profile && !revision && !queued && flushWeekNote()) {
        const guest = guestSnapshot();
        if (!persist(guest.workspace,guest.photos)) return;
        useWorkspace(guest);
        render();
        if (await flush()) { refreshAccountViews(); flash('Browser draft saved to your account.'); }
      } else if (action === 'signout') {
        if (!flushWeekNote() || (queued && !(await flush()))) { flash('Resolve pending edits before signing out.'); return; }
        const result = await client.auth.signOut({scope:'local'});
        if (result.error) flash('Could not sign out. Try again.');
        else if (accountDialog.open) accountDialog.close();
      }
    } catch { message('That action could not be completed. Try again.',true); }
  });
  accountDialog.addEventListener('submit',async event => {
    const accountForm = event.target;
    const mode = accountForm.dataset.accountForm;
    if (!mode) return;
    event.preventDefault();
    const values = new FormData(accountForm);
    const submitButton = accountForm.querySelector('[type="submit"]');
    submitButton.disabled = true;
    const address = values.get('email')?.trim();
    const secret = values.get('password');
    try {
      if ((mode === 'signup' || mode === 'signin') && !flushWeekNote()) {
        message('Save the pending weekly note before continuing.',true);
        return;
      }
      if (mode === 'signup') {
        const result = await client.auth.signUp({email:address,password:secret,options:{emailRedirectTo:redirectTo}});
        if (result.error) message(authError(result.error,'Could not create your account. Check the details and try again.'),true);
        else if (!result.data.session) showCode('signup',address);
      } else if (mode === 'signin') {
        const result = await client.auth.signInWithPassword({email:address,password:secret});
        if (result.error?.code === 'email_not_confirmed') {
          showCode('signup',address);
          message('Verify your email before signing in. If you need a fresh code, select Resend code.');
        } else if (result.error) message(authError(result.error,'Sign-in is unavailable right now. Try again.'),true);
      } else if (mode === 'reset' || mode === 'send-change') {
        const target = address || user.email;
        const result = await client.auth.resetPasswordForEmail(target,{redirectTo});
        if (result.error) message(authError(result.error,'Could not request a reset code. Try again shortly.'),true);
        else showCode('recovery',target);
      } else if (mode === 'code' && challenge) {
        const {type,address:target} = challenge;
        const token = values.get('code').trim();
        if (!/^\d{6}$/.test(token)) { message('Enter all six digits.',true); return; }
        const result = await client.auth.verifyOtp({email:target,token,type:type === 'signup' ? 'email' : 'recovery'});
        if (result.error) message(authError(result.error,'We couldn’t verify that code. Try again.'),true);
        else {
          challenge = null;
          recovery = type === 'recovery';
          emailVerified = type === 'signup';
        }
      } else if (mode === 'password') {
        const result = await client.auth.updateUser({password:secret});
        if (result.error) message(authError(result.error,'Could not update your password. Request a fresh reset code and try again.'),true);
        else { recovery = false; accountDialog.close(); flash('Password updated.'); }
      } else if (mode === 'profile' || mode === 'nickname') {
        const nickname = values.get('nickname').trim();
        if (!nickname) { message('Enter a nickname.',true); return; }
        const table = client.from('vindelton_profiles');
        const result = mode === 'profile' ?
          await table.insert({username:values.get('username').trim().toLowerCase(),nickname}).select('username,nickname').single() :
          await table.update({nickname}).eq('user_id',user.id).select('username,nickname').single();
        if (result.error) message(result.error.code === '23505' ? 'That username is taken. Try another.' :
          'Could not save your profile. Try again.',true);
        else { profile = result.data; accountDialog.close(); render(); }
      }
    } catch { message('That action could not be completed. Try again.',true); }
    finally { submitButton.disabled = false; }
  });
}
