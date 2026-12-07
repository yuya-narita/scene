const api='https://scene-studio-api.a-hako.workers.dev';
const shelf=document.querySelector('#publishedManga');
async function load(){
  const response=await fetch(api+'/discover?format=manga',{cache:'no-store'});
  if(!response.ok)throw Error();
  const result=await response.json();
  if(!result.ok||!Array.isArray(result.works))throw Error();
  for(const work of result.works){
    if(work.format!=='manga'||!/^[-\w]{6,80}$/.test(work.publicationId))continue;
    const card=document.querySelector('main > article').cloneNode(true);
    const link=new URL('../../',location.href);
    link.searchParams.set('src',api+'/work/'+work.publicationId+'?raw=1');
    for(const a of card.querySelectorAll('a'))a.href=link;
    card.querySelector('.cover-link').setAttribute('aria-label',work.title+'を開く');
    const image=card.querySelector('img');
    if(work.coverUrl?.startsWith(api+'/asset/')){image.src=work.coverUrl;image.alt=work.title+'の表紙';image.loading='lazy';}
    else card.querySelector('figure').remove();
    card.querySelector('h2').textContent=work.title;
    card.querySelector('.episode').textContent=[work.author?.displayName,work.episodeLabel].filter(Boolean).join(' · ');
    card.querySelector('.book > p:not(.episode)').textContent=work.description||'';
    shelf.append(card);
  }
}
load().catch(()=>{document.querySelector('#catalogStatus').textContent='公開作品を読み込めませんでした。再読み込みしてください。';});
