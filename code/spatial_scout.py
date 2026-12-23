"""Spatial literature scout. Python 3.9+, standard library only.
Run python3 spatial_scout.py "TLS survival" or run without arguments.
The accompanying library contains metadata and reading prompts, not abstracts.
Only PubMed IDs are sent to Europe PMC. Verify every match in the original.
"""
import json, re, sys, html, urllib.request
from pathlib import Path
source = Path(__file__).resolve().parents[1] / "data" / "papers.js"
papers = json.loads(source.read_text(encoding="utf-8").split("=", 1)[1].strip().rstrip(";"))
aliases={'tls':'tertiary lymphoid structure','ai':'deep learning','cancer':'cancer tumor','prognosis':'survival prognostic prognosis','survival':'survival prognostic prognosis','rna':'rna transcriptomics','maturity':'mature maturity maturation','immunotherapy':'immunotherapy checkpoint'}
def tokens(text):
    return {word.rstrip('s') for word in re.findall('[a-z0-9]+',text.lower()) if len(word)>2 and word not in 'the and how what can with that are does have from paper for this which'.split()}
def abstract(p):
    url='https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:'+p['pmid']+'%20AND%20SRC:MED&format=json&resultType=core'
    with urllib.request.urlopen(url,timeout=8) as f:
        row=json.load(f)['resultList']['result'][0]
    if row['id']!=p['pmid']:return ''
    return ' '.join(html.unescape(re.sub('<[^>]*>',' ',row.get('abstractText',''))).split())
def scout(question):
    words=tokens(question+' '+' '.join(aliases.get(w,'') for w in re.findall('[a-z]+',question.lower())))
    def rank(p):
        return 3*len(words&tokens(p['title']))+len(words&tokens(p['question']+' '+p['activity']+' '+p['check']))
    selected=[p for p in sorted(papers,key=rank,reverse=True) if rank(p)][:4]
    if not selected:print('No local match. Try TLS survival, RNA imaging, or deep learning.')
    for p in selected:
        print('\n',p['year'],p['title'],'\n',p['link'])
        try: text=abstract(p)
        except (OSError,ValueError,IndexError,KeyError):
            print('Abstract unavailable. Open the citation to verify.');continue
        sentences=re.split(r'(?<=[.!?]) +',text)
        best=max(sentences,key=lambda s:len(words&tokens(s)))
        if not words&tokens(best):print('No matching abstract sentence.');continue
        print('Abstract excerpt ·',best)
        print('Reading prompt ·',p['check'])
    print('\nKeyword retrieval only. Check the population, comparison and endpoint before drawing conclusions.')
if __name__=='__main__':
    scout(' '.join(sys.argv[1:]) or 'TLS survival')
