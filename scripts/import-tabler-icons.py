"""Build the static outline catalog from @tabler/icons 3.65.0.

Usage: python scripts/import-tabler-icons.py path/to/extracted/package
"""
import json
import re
import shutil
import sys
from html import escape
from pathlib import Path

source = Path(sys.argv[1])
metadata = json.loads((source / 'icons.json').read_text())
nodes = json.loads((source / 'tabler-nodes-outline.json').read_text())

# Extra categories and workplace terms from the Vindelton icon brief.
groups = {
    'Construction': {
        'crane': 'tower crane construction site ก่อสร้าง เครน',
        'crane-off': 'crane maintenance heavy lifting',
        'barrier-block': 'brick wall concrete block masonry',
        'backhoe': 'excavator earthmoving digging',
        'bulldozer': 'earthmoving grading',
        'helmet': 'hard hat site safety personal protective equipment',
        'wrecking-ball': 'demolition construction heavy machine',
        'ruler-measure': 'tape measure measuring tape estimate measurement',
        'layout-grid': 'blueprint floor plan construction drawing',
        'ladder': 'scaffold scaffolding access',
        'hammer': 'carpentry tool construction',
        'hammer-drill': 'power drill rotary hammer tool construction',
        'tool': 'wrench spanner mechanical repair construction',
        'tools': 'toolbox tools maintenance repair handyman',
        'axe': 'woodworking logging forestry',
        'saw': 'woodworking saw carpentry',
        'screwdriver': 'mechanic assembly repairs woodworking',
        'paint': 'paint roller decorating painter',
        'pipeline': 'pipe plumbing plumber water sewer',
        'plug': 'electrical outlet electrician socket',
        'settings': 'gear cog machinery mechanism construction เฟือง',
        'forklift': 'construction pallet warehouse material handling',
        'tractor': 'agriculture farm construction heavy equipment',
        'building-bridge': 'civil engineering infrastructure structural construction',
    },
    'Anatomy': {
        'bone': 'bone skeleton femur anatomy orthopedics orthopaedic joint กระดูก',
        'bone-off': 'bone break broken bone ortho fracture',
        'lungs': 'respiratory pulmonology breathing thoracic',
        'brain': 'neurology neuroscience nervous system',
        'eye': 'ophthalmology vision optometry',
        'ear': 'ent audiology otology hearing',
        'dental': 'tooth teeth dentistry oral health',
        'heart': 'cardiology anatomy organ',
    },
    'Clinical': {
        'ambulance': 'emergency department emergency medical response ems',
        'building-hospital': 'clinic healthcare ward outpatient inpatient',
        'vaccine': 'injection immunization vaccination syringe',
        'vaccine-bottle': 'vial medication immunization dose',
        'first-aid-kit': 'medical kit emergency healthcare',
        'medical-cross': 'healthcare first aid hospital clinic',
        'wheelchair': 'disability accessibility rehabilitation physiotherapy',
        'accessible': 'accessibility disability inclusive mobility',
        'prescription': 'pharmacy medicine order medication rx',
        'file-certificate': 'medical certificate certification documentation',
        'bandage': 'dressing wound care first aid',
        'thermometer': 'vitals fever temperature triage',
        'crutches': 'orthopedics disability mobility trauma',
        'baby-carriage': 'pediatrics parenting baby newborn',
        'baby-bottle': 'infant feeding neonatal pediatrics',
        'blood': 'donation transfusion hematology sample',
        'emergency-bed': 'stretcher trauma hospital ward transport',
    },
    'Lab': {
        'atom': 'orbital science physics chemistry',
        'molecule': 'chemical bond chemistry protein ligand',
        'dna': 'genetics sequencing molecular laboratory',
        'dna-2': 'double helix genes polymerase reaction',
        'test-pipe': 'test tube reagent conical tube cryovial',
        'flask': 'erlenmeyer chemistry reaction vessel',
        'flask-2': 'beaker graduated cylinder volumetric',
        'microscope': 'histology neuropathology microbiology parasitology',
        'virus': 'virology pathogen microorganism biological sample',
        'biohazard': 'biosafety specimen sharps waste containment',
        'droplet': 'formulation mixing particle emulsion',
        'magnet': 'physics separation magnetic beads',
        'wash-machine': 'lab washing autoclave sterilization',
        'temperature-snow': 'cold chain freezer stability chamber',
    },
    'Logistics': {
        'building-warehouse': 'cargo distribution stock inventory fulfillment shipping',
        'forklift': 'pallet inventory freight stocktake',
        'truck-delivery': 'shipping delivery courier last mile',
        'truck-return': 'returns reverse logistics',
        'barcode': 'inventory shelf parcel label sample lot',
        'package': 'shipping box parcel warehouse',
        'container': 'freight storage shipping container',
        'ship': 'cargo ship ferry maritime shipping',
        'train': 'freight train rail logistics',
        'route': 'delivery route itinerary logistics',
    },
    'Agriculture': {
        'tractor': 'crop field agricultural machinery farming',
        'seeding': 'seedling nursery growing greenhouse farm',
        'plant': 'plants garden crops growing agriculture',
        'building-barn': 'farm livestock agriculture animal shelter',
        'fence': 'pasture farm boundary agriculture',
        'droplet': 'irrigation watering',
        'shovel': 'soil compost gardening landscaping',
        'bee': 'beehive pollination apiculture agriculture',
        'eggs': 'poultry agriculture farming livestock',
    },
    'Finance': {
        'cash': 'payment salary payroll currency finance',
        'coin': 'savings retirement cash currency finance',
        'receipt': 'invoice spending proof of payment accounting expenses',
        'calculator': 'tax budgeting finance accounting',
        'building-bank': 'lending debt loan savings deposit finance',
        'credit-card': 'payment spending finance subscription',
        'wallet': 'budget finance savings expenses',
        'pig-money': 'savings retirement piggy bank finance',
        'report-money': 'ledger balance sheet annual report portfolio investor',
        'chart-line': 'investment performance stock growth',
    },
    'Legal': {
        'gavel': 'court lawsuit justice law legal proceedings',
        'scale': 'justice law legal court equality',
        'file-certificate': 'permit license contract records compliance',
        'signature': 'contract approval application signing',
        'rubber-stamp': 'notarization certification document approval',
        'file-text': 'legal brief procedure policy regulation audit',
    },
    'Food service': {
        'chef-hat': 'hospitality cook kitchen culinary restaurant',
        'tools-kitchen-2': 'utensils catering restaurant meal prep',
        'bell-ringing': 'concierge bell guest service hospitality reminder',
        'hotel-service': 'hotel room service reservations hospitality',
        'salad': 'nutrition healthy diet grocery meal prep',
        'coffee': 'cafe beverages barista espresso',
    },
    'Accessibility': {
        'accessible': 'accommodation inclusive ADA disability support',
        'wheelchair': 'mobility disability accessible transport',
        'braille': 'blind blindness literacy tactile accessibility',
        'ear-off': 'deaf hard of hearing hearing impairment accessibility',
        'eye-off': 'blind low vision visual impairment',
        'hand-stop': 'sign language interpreter gesture',
    },
    'Caregiving': {
        'baby-carriage': 'childcare parenting early years caregiver',
        'baby-bottle': 'feeding newborn parent lactation',
        'home-heart': 'elder care home visit hospice geriatric caregiver',
        'wheelchair': 'assistive mobility caregiver home care',
        'heart-handshake': 'mutual aid family intervention social services',
    },
    'Arts and crafts': {
        'needle-thread': 'sewing quilting embroidery mending fashion',
        'shirt': 'tailor sewing garment alteration textiles',
        'scissors': 'craft scrapbooking tailoring cutting fabric',
        'color-swatch': 'branding watercolor color matching craft',
        'brush': 'paintbrush painting illustration arts',
        'wood': 'woodworking timber craft carving',
        'candle': 'candle making wax craft aromatherapy',
    },
    'Sports': {
        'ball-basketball': 'บาส บาสเกตบอล hoops basketball sport practice',
        'play-basketball': 'บาส halftime free throw basketball practice',
        'play-football': 'soccer futsal training football',
        'ping-pong': 'table tennis paddle sport practice',
        'badminton': 'shuttlecock racket racquet practice',
        'swimming': 'swim lap pool aqua sports',
        'barbell': 'strength training gym lifting weights',
        'treadmill': 'running exercise cardio training',
        'yoga': 'mobility recovery stretching meditation',
    },
    'Community': {
        'heart-handshake': 'donation charity volunteer community outreach mutual aid',
        'users-group': 'team stewardship community people family caregiver',
        'building-community': 'neighborhood center meeting outreach community',
        'ballot': 'election vote democracy public meeting policy',
        'recycle': 'reuse sustainability climate environmental volunteer',
    },
    'Home': {
        'wash-machine': 'laundry washing cleaning chores household',
        'iron': 'ironing laundry clothes chore',
        'vacuum-cleaner': 'vacuum cleaning household chores',
        'fridge': 'refrigerator groceries cold storage kitchen',
        'bed': 'sleep rest recovery home',
        'armchair': 'living room furniture chair sofa home',
        'mailbox': 'mail post letters parcels home',
        'home-dollar': 'rent utilities mortgage housing budget',
    },
}
extras = {}
for category, aliases in groups.items():
    for name, keywords in aliases.items():
        if name in metadata and name in nodes:
            extras.setdefault(name, []).append((category, keywords))

catalog = {}
for name, entry in sorted(metadata.items()):
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]*', name) or name not in nodes or 'outline' not in entry['styles']:
        continue
    category = {'Health':'Healthcare', 'Sport':'Sports', 'E-commerce':'Retail', 'Brand':'Brands'}.get(
        entry['category'], entry['category'])
    aliases = extras.get(name, [])
    categories = list(dict.fromkeys([category, *(group for group, _ in aliases)]))
    tags = ' '.join(dict.fromkeys([*map(str, entry['tags']), *(tag for _, terms in aliases for tag in terms.split())]))
    label = 'Gear' if name == 'settings' else name.replace('-', ' ').capitalize()
    paths = []
    for tag, attributes in nodes[name]:
        if tag != 'path' or attributes.keys() - {'d','fill','stroke','opacity'}:
            raise ValueError(f'Unexpected SVG node in {name}')
        svg_attributes = ' '.join(f'{key}="{escape(str(value), quote=True)}"' for key, value in attributes.items())
        paths.append(f'<path {svg_attributes}/>')
    catalog['tabler-' + name] = [label, ','.join(categories), tags, ''.join(paths)]

destination = Path(__file__).resolve().parents[1] / 'dist'
with (destination / 'tabler-icon-library.js').open('w',encoding='utf-8') as output:
    output.write("'use strict';\n\n// Generated from @tabler/icons 3.65.0. See tabler-license.txt.\nconst tablerIconLibrary = {\n")
    for name, entry in catalog.items():
        output.write(f'  "{name}":{json.dumps(entry, ensure_ascii=False, separators=(",", ":"))},\n')
    output.write('};\n')
shutil.copyfile(source / 'LICENSE', destination / 'tabler-license.txt')
print(f'Imported {len(catalog):,} outline icons.')
