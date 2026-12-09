from pathlib import Path
from urllib.parse import urlparse, unquote
import collections
import datetime
import hashlib
import json
import re
import subprocess
from PIL import Image
from lxml import html

w=Path('/workspace/scratch/bee9e653baae')
out=w/'acceptance-2-samuel-05-08/machine-review'
raw=w/'acceptance-2-samuel-05-08/raw/evidence'
published=w/'implementation-review/published-main-final'
baseline=w/'baseline-start'
main='7e8e1f7ca0a569e583c6b1322b6cbfb3c459fac0'
tree='d0cd352fccddab9b3c7dd29aed8effbf837b700c'
start='d7c1d5a0aedb266734b08cc573d65a3f47197a37'
parents=[start,'336b3b1bf99d6def28af8ba0764c105378d25565']

def load(p): return json.loads(p.read_text())
def sha(data): return hashlib.sha256(data).hexdigest()
def identity(p,label=None):
    data=p.read_bytes()
    return {'path':label or p.name,'bytes':len(data),'sha256':sha(data)}
def write(name,value):
    p=out/name
    assert not p.exists(),p
    text=json.dumps(value,indent=2)+'\n'
    assert not re.search(r'/Users/[^/\s]+',text),'Private owner path escaped into review report'
    p.write_text(text)
    return identity(p)

archive=load(out/'archive-extraction-review.json')
assert archive['status']=='PASS_INDEPENDENT_ARCHIVE_AND_EXTRACTION_IDENTITY'
assert archive['substantive_files']==88 and archive['actual_pngs']==63 and archive['macOS_metadata_companions']==92
fresh=load(out/'current-published-full-file-readback-v2.json')
assert fresh['status']=='PASS_FULL_FILE_READBACK' and fresh['head']==main and fresh['tree']==tree and fresh['ordered_parents']==parents
assert fresh['complete_git_tree_entries']==2906 and fresh['file_count']==2703 and fresh['file_bytes']==381009684
assert fresh['api_tree']['exact_api_git_tree_match'] and not fresh['api_tree']['truncated']
ledger={f['path']:f for f in fresh['files']}
raw_files={str(p.relative_to(raw)):p for p in raw.rglob('*') if p.is_file() and not any(x.startswith('._') for x in p.relative_to(raw).parts)}
assert len(raw_files)==88
summary=load(raw/'macos-run-summary.json')
assert summary['status']=='MACHINE_CHECKS_PASSED_REVIEW_PENDING'
assert summary['acceptance_status']=='PENDING_INDEPENDENT_REVIEW'
assert summary['execution_operator']=='owner-run macOS verification'
assert summary['requested_published_commit']==summary['tested_head']==summary['live_main_at_clone']==main
assert summary['tested_tree']==tree and summary['parents']==parents and summary['starting_main']==start
assert summary['repository']=='https://github.com/bentlema/bible-study-guide'
assert summary['fresh_checkouts'] and not summary['rebuilt'] and summary['browser_network_offline']
assert summary['os']=={'platform':'darwin','release':'27.2.0','architecture':'arm64'}
assert summary['node']=='v24.17.0' and summary['npm']=='11.13.0'
assert summary['browser']['product']=='Google Chrome' and summary['browser']['version']=='158.0.8127.109'
assert summary['browser']['selected_executable_basename']=='Google Chrome'
assert summary['browser']['bytes']==349152 and summary['browser']['sha256']=='4ab5990d1ac700b6739b9e0ed463c3fb2d1421d95f5d43859250213d7c267620'
assert not summary['browser']['downloaded'] and summary['browser']['sandbox_enabled_on_macos']
viewports=[{'width':1440,'height':1000},{'width':390,'height':844}]
assert summary['viewports']==viewports

script_names=['run-macos-offline.mjs','verify-samuel-reader.mjs','check-source-to-html.mjs','check-offline.mjs','capture-samuel-chart.mjs']
assert set(summary['scripts'])==set(script_names)
script_ids=[]
for name in script_names:
    path='docs/qa/2-samuel-05-08/'+name
    for k in ['bytes','sha256']: assert summary['scripts'][name][k]==ledger[path][k]
    script_ids.append(ledger[path])
assert summary['scripts']['run-macos-offline.mjs']['sha256']=='12558c9b168285c3dcf8c7ec68d83bad1d96fc985992b02b0159b64d948341be'
deps=summary['locked_dependencies']
for key,path in [('package','source/package.json'),('lock','source/package-lock.json')]:
    assert all(deps[key][k]==ledger[path][k] for k in ['sha256','bytes'])
assert deps['installation_outside_checkouts'] and deps['playwright_skip_browser_download'] and deps['lifecycle_scripts_disabled']
lock=load(published/'source/package-lock.json')
assert lock['packages']['node_modules/marked']['version']=='17.0.5'
assert lock['packages']['node_modules/playwright']['version']=='1.62.1'

labels=['npm-version','clone','checkout-published','checkout-baseline','install-locked-packages','source-to-html','samuel-routes','seven-documents','chart-captures']
assert [x['label'] for x in summary['commands']]==labels
logs=[]
for command in summary['commands']:
    assert command['exit_code']==0 and command['signal'] is None and command['spawn_error'] is None
    assert command['stdout_retained'] and command['stderr_retained']
    for stream in ['stdout','stderr']:
        path=command['label']+'.'+stream+'.txt'
        assert path in raw_files
        raw_files[path].read_text()
        logs.append(identity(raw_files[path],path))
assert len(logs)==18
assert (raw/'npm-version.stdout.txt').read_text().strip()==summary['npm']
assert '7e8e1f7' in (raw/'checkout-published.stderr.txt').read_text()
assert 'd7c1d5a' in (raw/'checkout-baseline.stdout.txt').read_text()
assert 'added 10 packages' in (raw/'install-locked-packages.stdout.txt').read_text()
for label in ['npm-version','install-locked-packages','source-to-html','samuel-routes','seven-documents','chart-captures']:
    assert (raw/(label+'.stderr.txt')).read_bytes()==b''
source_stdout=json.loads((raw/'source-to-html.stdout.txt').read_text())
assert source_stdout['status']=='PASS' and source_stdout['expected']==source_stdout['matched']==source_stdout['actual']==275
assert json.loads((raw/'samuel-routes.stdout.txt').read_text())=={'status':'PASS','screenshots':28,'print_charts':220}
assert json.loads((raw/'chart-captures.stdout.txt').read_text())=={'status':'PASS','head':main,'screenshots':4}
assert sum(line.startswith('PASS:') for line in (raw/'seven-documents.stdout.txt').read_text().splitlines())==8

component_names=['published-source-to-html.json','published-samuel/samuel-reader.json','published-offline/offline-report.json','published-charts/samuel-chart-captures.json']
assert [x['name'] for x in summary['component_reports']]==component_names
components={name:load(raw/name) for name in component_names}
for item in summary['component_reports']:
    actual=identity(raw/item['name'],item['name'])
    assert actual['bytes']==item['bytes'] and actual['sha256']==item['sha256']
browser_identity=None
for name,d in components.items():
    assert d['status']=='PASS' and d['tested_head']==main and d['tested_tree']==tree
    assert d['execution_operator']=='owner-run macOS verification'
    assert d['independent_review_status']=='PENDING_SEPARATE_EVIDENCE_AND_SCREENSHOT_REVIEW'
    assert d['browser_version']=='158.0.8127.109' and d['browser_product']=='Google Chrome' and d['platform']=='darwin'
    assert d['browser_runtime']['product']=='Chrome/158.0.8127.109'
    if browser_identity is None: browser_identity=d['browser_runtime']
    else: assert d['browser_runtime']==browser_identity
    if 'worktree_status_after_tests' in d: assert d['worktree_status_after_tests']==''
    for field in ['network_attempts','failed_requests','script_errors','console_errors','errors']:
        if field in d: assert d[field]==[]
for report,script in zip(component_names,['check-source-to-html.mjs','verify-samuel-reader.mjs','check-offline.mjs','capture-samuel-chart.mjs']):
    assert components[report]['qa_script_sha256']==summary['scripts'][script]['sha256']

preserve=load(raw/'published-git-preservation.json')
assert preserve['status']=='PASS' and preserve['tested_head']==main and preserve['tested_tree']==tree and preserve['starting_main']==start
assert len(preserve['final_files'])==2703 and len(preserve['protected_files'])==2499 and len(preserve['suffixes'])==7
assert {x['path'] for x in preserve['final_files']}==set(ledger)
for row in preserve['final_files']:
    assert row['type']=='blob'
    assert all(row[k]==ledger[row['path']][k] for k in ['mode','git_blob','bytes','sha256'])
protected={x['path'] for x in preserve['protected_files']}
assert protected==set(ledger)-set(fresh['changes']['added_paths'])-set(fresh['changes']['changed_paths'])
for row in preserve['protected_files']:
    assert all(row[k]==ledger[row['path']][k] for k in ['mode','git_blob','bytes','sha256'])
assert {x['path']:x for x in preserve['suffixes']}=={x['path']:x for x in fresh['changes']['whole_prior_suffixes']}
assert summary['final_files']==2703 and summary['protected_files']==2499 and summary['historical_suffixes']==7

source=components[component_names[0]]
static=load(published/'docs/qa/2-samuel-05-08/implementation-review/reader-integration/static-reader.json')
static_chapters={(x['book'],x['chapter']):x for x in static['chapters']}
assert source['expected_chapter_studies']==source['required_chapter_studies']==source['actual_chapter_studies']==source['matched_chapter_studies']==275
assert source['unexpected_ids']==[] and len(source['chapters'])==275
assert source['parser_versions']=={'marked':'17.0.5','playwright':'1.62.1'}
for row in source['chapters']:
    s=static_chapters[(row['book'],row['chapter'])]
    assert row['status']=='PASS' and row['source_sha256']==ledger[row['source']]['sha256']
    assert row['expected_text_sha256']==row['actual_text_sha256']==s['source_text_sha256']==s['rendered_text_sha256']
    assert row['normalized_characters']==s['characters']

samuel=components[component_names[1]]
assert samuel['worktree_status']=='' and samuel['book_metadata']['result']=='PASS'
assert samuel['book_metadata']['canonical_chapters']==24 and samuel['book_metadata']['reviewed_studies']==8
assert samuel['book_metadata']['other_book_statuses_unchanged']==65
assert samuel['study_count_metadata']['html_chapter_studies']==275 and samuel['study_count_metadata']['expanded_chapter_studies']==117
assert samuel['markdown_index']=={'chapters':list(range(1,9)),'result':'PASS'}
kjv_text=(published/'assets/kjv-data.js').read_text()
kjv=json.loads(re.match(r'\s*window\.KJV_DATA\s*=\s*([\s\S]*?)\s*;?\s*$',kjv_text).group(1))
canonical={int(ch):len(verses) for ch,verses in kjv['verses']['2 Samuel'].items()}
assert len(canonical)==24 and sum(canonical.values())==695
assert len(samuel['viewports'])==2
for row,viewport in zip(samuel['viewports'],viewports):
    assert row['viewport']==viewport and row['status']=='PASS'
    assert [x['chapter'] for x in row['studies']]==[5,6,7,8]
    for study in row['studies']:
        ch=study['chapter'];expected=[f'#2-samuel-chapter-{ch-1}','#2-samuel-chapter-index']
        if ch<8:expected.append(f'#2-samuel-chapter-{ch+1}')
        assert study['verses']==canonical[ch] and study['questions']==8 and study['complete_text_match'] and study['result']=='PASS' and study['navigation']==expected
    assert [x['chapter'] for x in row['canonical_chapters']]==list(range(1,25))
    for ch in row['canonical_chapters']:
        assert ch['verses']==canonical[ch['chapter']] and ch['complete_text_match'] and ch['result']=='PASS'
    assert row['range_boundary']=={'reverse':'5→4','forward':'4→5','actual_clicks':True,'result':'PASS'}
    assert any('both Samuel book boundaries clicked' in x and '5→4→5' in x and '5→6→7→8' in x and 'no study9' in x for x in row['checks'])
    assert row['keyboard_pan']['left']>0 and row['keyboard_pan']['chart']>row['keyboard_pan']['frame']
    assert row['document_geometry']=={'viewport_width':viewport['width'],'document_width':viewport['width']}
    assert row['study_count_metadata']['guide_data_plan_matches'] and row['study_count_metadata']['result']=='PASS'
assert len(samuel['preserved_files'])==39
for p in samuel['preserved_files']:
    assert p['result']=='PASS' and ledger[p['file']]['sha256']==p['sha256'] and (baseline/p['file']).read_bytes()==(published/p['file']).read_bytes()
assert len(samuel['print_comparisons'])==5 and sum(x['charts'] for x in samuel['print_comparisons'])==220
for p in samuel['print_comparisons']:
    assert p['result']=='PASS' and p['current_sha256']==ledger[p['file']]['sha256']
    assert p['baseline_sha256']==sha((baseline/p['file']).read_bytes())
    doc=html.document_fromstring((published/p['file']).read_bytes())
    assert len(doc.xpath('//img[substring(@src,string-length(@src)-3)=".svg"]'))==p['charts']

offline=components[component_names[2]]
assert offline['viewports']==viewports and len(offline['documents'])==7
assert [x['file'] for x in offline['documents']]==offline['html_inventory']
chart_count=0
owner_style_prefixes=set()
for d in offline['documents']:
    assert d['status']=='PASS' and d['sha256']==ledger[d['file']]['sha256']
    for f in ['errors','network_attempts','failed_requests','console_errors']:assert d[f]==[]
    assert d['resources']['online'] is False and d['resources']['missing_images']==[]
    assert len(d['resources']['font_faces'])==5 and all(x['status']=='loaded' for x in d['resources']['font_faces'])
    for url in d['resources']['loaded_stylesheets']:
        parsed=urlparse(url);assert parsed.scheme=='file' and not parsed.netloc and parsed.path.endswith('/published/assets/style.css')
        owner_style_prefixes.add(parsed.path[:-len('/published/assets/style.css')])
    doc=html.document_fromstring((published/d['file']).read_bytes())
    assert len(doc.xpath('//img'))==d['resources']['image_count']
    charts=len(doc.xpath('//img[substring(@src,string-length(@src)-3)=".svg"]'))
    assert d['desktop_chart_count']==d['mobile_chart_count']==charts
    chart_count+=charts
    for key,viewport in zip(['desktop','mobile'],viewports):
        assert d[key]=={'viewport_width':viewport['width'],'document_width':viewport['width'],'horizontal_overflow':False,'overflowing_elements':[]}
assert chart_count==220 and len(owner_style_prefixes)==1
root_doc=offline['documents'][0]
assert len(root_doc['reviewed_books'])==14
for row in root_doc['reviewed_books']:
    if row['book']=='2 Samuel': assert row['available_studies']==list(range(1,9)) and row['exercised_studies']==[5,6,7,8] and row['canonical_chapters']==24
    if row['book']=='1 Samuel': assert row['available_studies']==row['exercised_studies']==list(range(1,32))

charts=components[component_names[3]]
assert len(charts['geometry'])==2
for row,viewport in zip(charts['geometry'],viewports):
    assert row['viewport']==viewport and len(row['positions'])==2
    initial,right=row['positions']
    assert initial['position']=='initial' and initial['scroll_left']==0
    assert right['position']=='right' and right['scroll_left']==right['scroll_width']-right['client_width']
    assert right['scroll_left']>0 and initial['image_width']==right['image_width'] and initial['image_height']==right['image_height']
    for p in row['positions']:assert p['frame_left']>=0 and p['frame_right']<=viewport['width']

runtime={}
def bind_runtime(path,digest,report):
    assert path in ledger and ledger[path]['sha256']==digest
    assert sha((published/path).read_bytes())==digest
    if path not in runtime:runtime[path]={'sha256':digest,'evidence':[]}
    assert runtime[path]['sha256']==digest
    runtime[path]['evidence'].append(report)
for name,d in components.items():
    for field in ['input_sha256','reading_asset_sha256']:
        for path,digest in d.get(field,{}).items():bind_runtime(path,digest,name)
    for row in d.get('documents',[]):bind_runtime(row['file'],row['sha256'],name)
    for row in d.get('preserved_files',[]):bind_runtime(row['file'],row['sha256'],name)
    for row in d.get('print_comparisons',[]):bind_runtime(row['file'],row['current_sha256'],name)
    for capture in d.get('capture_settlements',[]):
        assert capture['font_status']=='loaded' and capture['scroll_x']==0 and capture['viewport'] in viewports
        for img in capture['images']:
            path=unquote(re.split(r'[?#]',img['src'])[0]);assert not urlparse(path).scheme and not path.startswith('/') and '..' not in Path(path).parts
            assert img['complete'] and img['natural_width']>0 and img['natural_height']>0
            bind_runtime(path,sha((published/path).read_bytes()),name)
runtime_owner=load(raw/'published-runtime-input-identities.json')
assert runtime_owner['status']=='PASS' and runtime_owner['tested_head']==main and runtime_owner['tested_tree']==tree
assert len(runtime)==summary['runtime_inputs']==len(runtime_owner['files'])==423
assert {x['path'] for x in runtime_owner['files']}==set(runtime)
runtime_rows=[]
for row in runtime_owner['files']:
    path=row['path'];assert all(row[k]==ledger[path][k] for k in ['mode','git_blob','bytes','sha256'])
    assert row['type']=='blob' and row['evidence']==runtime[path]['evidence']
    runtime_rows.append({**row,'independently_reconstructed_and_rehashed':True})
runtime_record=write('runtime-input-union-review.json',{'reviewer':'/root/implementation_review','decision':'ACCEPTED_EXACT_OWNER_RUNTIME_INPUT_UNION','tested_head':main,'tested_tree':tree,'unique_paths':423,'scope':runtime_owner['scope'],'reconstructed_from':'Every direct source/route/chart input, reading asset, document, preserved-file reference, current print document and captured image in all four component reports. Input count deliberately excludes the five separately bound QA scripts and two locked dependency manifests.','files':runtime_rows})

static_union=load(published/'docs/qa/2-samuel-05-08/implementation-review/reader-integration/static-input-union.json')
assert len(static_union['inputs'])==723
for f in static_union['inputs']:
    assert all(ledger[f['path']][k]==f[k] for k in ['bytes','sha256','git_blob'])
    assert sha((published/f['path']).read_bytes())==f['sha256']
content=load(published/'docs/qa/2-samuel-05-08/content-review/final-content-acceptance.json')
dependency=load(published/'docs/qa/2-samuel-05-08/content-review/final-input-union.json')
assert len(content['final_accepted_files'])==10 and len(dependency['union'])==18
for f in content['final_accepted_files']:
    assert all(ledger[f['path']][k]==f[k] for k in ['bytes','sha256','git_blob'])
for f in dependency['union']:
    assert all(ledger[f['repository_path']][k]==f[k] for k in ['bytes','sha256','git_blob'])
source_static_record=write('separate-static-and-source-binding.json',{'reviewer':'/root/implementation_review','tested_head':main,'tested_tree':tree,'static_inputs':723,'static_scope_is_distinct_from_runtime423':True,'all_rehashed_and_exact':True,'static_union':static_union['inputs'],'accepted_editorial_files':content['final_accepted_files'],'focused_validation_report_inputs':15,'validation_dependencies_including_code':17,'content_validation_dependencies':18,'content_validation_union':dependency['union'],'source_content_not_reopened':True})

pngs={p:f for p,f in raw_files.items() if p.endswith('.png')}
assert len(pngs)==63 and len(summary['screenshots'])==63
assert {x['path'] for x in summary['screenshots']}==set(pngs)
capture_lookup={}
for prefix,d in [('published-samuel',samuel),('published-offline',offline),('published-charts',charts)]:
    for cap in d['capture_settlements']:
        path=prefix+'/'+cap['filename'];assert path not in capture_lookup;capture_lookup[path]=cap
    for screenshot in d.get('screenshots',[]):
        path=prefix+'/'+screenshot['filename'];data=pngs[path].read_bytes()
        assert screenshot['sha256']==sha(data)
        if 'bytes' in screenshot:assert screenshot['bytes']==len(data)
        assert screenshot['viewport']==capture_lookup[path]['viewport']
assert set(capture_lookup)==set(pngs)
png_rows=[]
for row in summary['screenshots']:
    path=row['path'];data=pngs[path].read_bytes()
    assert row['bytes']==len(data) and row['sha256']==sha(data)
    with Image.open(pngs[path]) as im:
        assert im.format=='PNG';size=im.size;im.verify()
    with Image.open(pngs[path]) as im:im.load()
    cap=capture_lookup[path];assert size==(cap['viewport']['width'],cap['viewport']['height'])
    png_rows.append({**row,'width':size[0],'height':size[1],'PNG_integrity_and_full_decode_pass':True,'capture_settlement':cap,'visual_inspection_by_this_reviewer':False})
assert collections.Counter(p.split('/')[0] for p in pngs)=={'published-samuel':28,'published-offline':31,'published-charts':4}
png_record=write('png-provenance-and-capture-review.json',{'reviewer':'/root/implementation_review','scope':'PNG identity, integrity, dimensions and capture provenance only; actual visual review is assigned separately.','tested_head':main,'actual_pngs':63,'capture_groups':{'samuel':28,'general':31,'chart':4},'all_owner_and_component_hashes_exact':True,'all_dimensions_match_recorded_viewports':True,'all_visible_capture_images_decoded_and_fonts_loaded':True,'screenshots':png_rows,'actual_visual_acceptance_by_this_reviewer':False})

non_png=[identity(f,p) for p,f in sorted(raw_files.items()) if not p.endswith('.png')]
assert len(non_png)==25
report_record=write('report-and-log-identities.json',{'reviewer':'/root/implementation_review','tested_head':main,'non_png_files':25,'machine_JSON_reports':7,'retained_stage_logs':18,'all_files_read':True,'component_report_hash_relationships_exact':True,'raw_machine_pending_labels_preserved':True,'files':non_png})
assert sha((published/'source/data/TEXT-PCE.txt').read_bytes())=='ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5'
assert not (published/'source/2-samuel-chapters/09.md').exists()
assert subprocess.check_output(['git','-C',str(published),'status','--porcelain']).strip()==b''
assert subprocess.check_output(['git','-C',str(baseline),'status','--porcelain']).strip()==b''

report={
 'schema':'independent-owner-machine-provenance-input-acceptance/v1','reviewer':'/root/implementation_review','reviewed_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),
 'decision':'ACCEPTED_MACHINE_PROVENANCE_AND_INPUTS_ONLY','scope':'2 Samuel5–8 owner-run reader evidence; stop before9. Accepted source is bound without reopening editorial review. Actual screenshot visual review and acceptance publication remain separate.',
 'tested_published_main':main,'tested_tree':tree,'ordered_parents':parents,'starting_baseline':start,
 'archive':{k:archive[k] for k in ['archive_name','archive_bytes','archive_sha256','checksum_file_sha256','substantive_files','actual_pngs','macOS_metadata_companions']},
 'all_180_archive_regular_files_and_extraction_bytes_exact':True,'raw_originals_and_metadata_companions_preserved':True,
 'owner_execution':{'operator':summary['execution_operator'],'finished_utc':summary['finished_utc'],'host_reported':summary['os'],'node':summary['node'],'npm':summary['npm'],'browser_reported':summary['browser'],'four_component_CDP_identities_consistent':browser_identity,'fresh_published_and_baseline_checkouts':True,'rebuilt':False,'network_preparation':'Git/npm preparation only; all actual browser contexts use local files and offline:true.','five_published_QA_scripts_exact':script_ids,'locked_package_and_lock_exact':True,'lifecycle_scripts_disabled':True,'browser_download_disabled':True,'all_nine_stages_exit_zero':True,'all_18_stdout_stderr_logs_read':True,'no_component_stderr_errors':True},
 'source_to_render':{'all_275_statuses_and_source_hashes_checked':True,'all_275_expected_and_actual_text_hashes_match_prior_static_source_proof':True,'all_275_character_counts_match':True,'unexpected_ids':[],'normalization_limitations':source['limitations']},
 'route_and_canonical_acceptance':{'viewports':viewports,'new_studies':[5,6,7,8],'new_assigned_verses':95,'questions':32,'both_indexes':[1,2,3,4,5,6,7,8],'canonical_chapters':24,'canonical_verses':695,'complete_KJV_text_comparisons_each_viewport':True,'actual_5_to_4_to_5_clicks':True,'actual_5_to_6_to_7_to_8_clicks':True,'stop_before_study9':True,'both_1_Samuel31_2_Samuel1_boundary_clicks':True,'working_studies':275,'reviewed_of_canonical':'8 of24','illustrated_release_studies':117,'all39_named_route_preservation_inputs_exact':True},
 'seven_document_runtime':{'all_seven_document_identities_exact':True,'local_file_stylesheets':True,'browser_online_false':True,'all_images_loaded':True,'all_five_bundled_font_faces_loaded':True,'no_network_attempts_failed_requests_script_or_console_errors':True,'desktop_and_mobile_document_widths_equal_viewports':True,'reviewed_controls':'Contents/index/study navigation; book navigation and search; KJV ranges and invalid-range response; modal close controls; passage filters/no-result/clear/count; reading progress persistence/export/import; mobile modal fit and README command-table layout.'},
 'chart_and_print_scope':{'all220_SVG_placements_checked_at_each_viewport':True,'scale_formula':'Bound checker asserts actual width/height within1px of1.3 times actual original-size measurements; focusability, within-page frame and programmatic right-edge reachability checked for every placement.','selected_outline_actual_keyboard_pan':[{**x['viewport'],**x['keyboard_pan']} for x in samuel['viewports']],'selected_outline_initial_and_programmatic_right_edge_geometry':charts['geometry'],'ordinary_print_documents':5,'ordinary_print_SVG_placements':220,'print_assertion':'Bound verifier compares every matching SVG width and height to the exact baseline with absolute differences below0.1px. Reports retain document counts/hashes/PASS; individual per-chart print coordinate arrays were not retained.','physical_device_Safari_Firefox_or_PDF_acceptance':False},
 'input_and_publication_identity':{'runtime_union423_reconstructed_from_all_components':True,'runtime_union_record':runtime_record,'static_union723_separately_rehashed':True,'source10_and_content_validation18_exact':True,'separate_static_source_record':source_static_record,'owner_all2703_file_ledger_exact_to_fresh_independent_Git_disk_readback':True,'tree_entries':2906,'files':2703,'bytes':381009684,'protected_prior_files':2499,'whole_historical_suffixes':7,'immutable_Scripture_hash_exact':True},
 'capture_identity':{'actual_PNGs':63,'all_file_hashes_and_byte_counts_match_summary':True,'all_63_capture_settlements_and_dimensions_checked':True,'all_63_PNGs_fully_decoded_for_integrity_only':True,'record':png_record,'actual_visual_review_by_this_reviewer':False},
 'original_observations_preserved':[
  'General index-desktop capture follows prior navigation and is not a homepage claim; its recorded scroll position remains preserved. Modal PNGs show their visible portions, while complete chapter text is separately checked.',
  'The selected chart captures use programmatic initial/right-edge positions. Keyboard panning is a separate actual-control check, with positive9px desktop and4px mobile scroll; it is not a claim of keyboard panning every chart to its end.',
  'Chrome reports fallback SVG natural dimensions219×150 for the selected outline; actual measured display geometry is separately recorded. No artwork/resolution correction or replacement capture is inferred.',
  'Chrome protocol user agent retains its own generic Intel/MacOS10_15_7 text, while the owner host reports Darwin27.2.0 arm64; the browser user agent is not used to infer the physical host OS or architecture.',
  'The machine reports retain their original pending-independent-review labels. This separate receipt accepts the machine/provenance/input evidence only.',
  'An unrelated prior hosted scratch baseline path was unavailable during this resumed review. That actual readback error is recorded separately; the complete successful fresh read used the existing clean identical baseline-start checkout. No owner/browser execution was repeated.'
 ],
 'evidence':{'reports_and_logs':report_record,'fresh_full_readback':identity(out/'current-published-full-file-readback-v2.json'),'fresh_readback_execution':identity(out/'current-readback-v2-execution.json'),'archive_review':identity(out/'archive-extraction-review.json')},
 'machine_provenance_and_inputs_accepted':True,'blocking_machine_findings':[],'owner_report_errors':[],
 'visual_acceptance_by_this_reviewer':False,'combined_runtime_acceptance_requires_separate_visual_receipt':True,'published_runtime_and_milestone_flags_at_review':False,
 'reviewer_browser_launches':0,'reviewer_browser_downloads':0,'reviewer_browser_reruns':0,
 'remaining':'Separate actual visual acceptance of every one of these63 exact PNGs, exact public privacy mapping/import review and independent acceptance-only publication preserving runtime423/static723/source10/dependency18. Other teacher/art/chart/register/PDF/release/navigation/maps/history/private-archive gates remain separate.'
}
receipt=write('independent-machine-acceptance.json',report)
print(json.dumps({'decision':report['decision'],'tested_main':main,'runtime_inputs':423,'static_inputs':723,'source_identities':10,'content_validation_dependencies':18,'actual_PNGs_identity_checked':63,'machine_reports':7,'logs':18,'published_files':2703,'published_bytes':381009684,'receipt':receipt}))
