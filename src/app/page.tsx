const categories = [
  ["professionals", "Profissionais", "Encontre quem faz acontecer", "blue"],
  ["requests", "Preciso de ajuda", "Publique um pedido pontual", "coral"],
  ["jobs", "Vagas locais", "Oportunidades perto de casa", "yellow"],
  ["courses", "Cursos e formação", "Aprenda algo novo na região", "mint"],
];

export default function Home() {
  return <main>
    <header className="site-header">
      <a className="brand" href="#inicio"><img className="brand-mark" src="/brand/logo-mark.png" width="42" height="42" alt="" />Pontual</a>
      <nav><a href="#explorar">Explorar</a><a href="#como-funciona">Como funciona</a><a href="#profissionais">Profissionais</a></nav>
      <a className="header-cta" href="#anunciar">Anunciar grátis <span>→</span></a>
    </header>
    <section className="hero" id="inicio">
      <div><p className="eyebrow"><i />A sua cidade, em movimento</p><h1>O que você precisa,<br /><em>perto de você.</em></h1><p className="lead">Encontre profissionais, oportunidades e cursos — ou anuncie seu talento para a cidade inteira.</p>
        <form className="search-card"><label><span>⌕</span><input aria-label="O que você procura" placeholder="Ex.: faxina, eletricista, curso..." /></label><label><span>⌖</span><select aria-label="Escolha sua cidade" defaultValue=""><option value="" disabled>Escolha sua cidade</option><option>Vitória da Conquista</option><option>Jequié</option><option>Itabuna</option></select></label><button type="submit">Buscar <b>→</b></button></form>
        <p className="tags">Mais procurados: <a href="#explorar">Diarista</a><a href="#explorar">Eletricista</a><a href="#explorar">Frete</a><a href="#explorar">Reforço escolar</a></p>
      </div>
      <div className="hero-art"><img className="hero-image" src="/brand/hero-community.png" width="960" height="740" alt="Ilustração de profissionais da comunidade" fetchPriority="high" /></div>
    </section>
    <section className="trust"><span>✓ Pessoas da sua região</span><span>★ Reputação na comunidade</span><span>⌁ Contato direto e sem complicação</span></section>
    <section className="section" id="explorar"><div className="heading"><div><p className="eyebrow"><i />Explore a Pontual</p><h2>Tem espaço para<br /><em>todo mundo crescer.</em></h2></div><a href="#anunciar">Ver tudo →</a></div><div className="categories">{categories.map(([icon, title, description, color]) => <a href="#anunciar" className={`category ${color}`} key={title}><img className="category-image" src={`/brand/${icon}.png`} width="512" height="360" alt="" loading="lazy" /><b>{title}</b><small>{description}</small><em>→</em></a>)}</div></section>
    <section className="how" id="como-funciona"><div><p className="eyebrow light"><i />Simples assim</p><h2>Uma ponte entre quem precisa e <em>quem sabe fazer.</em></h2><a className="yellow-button" href="#anunciar">Quero fazer parte →</a></div><ol><li><b>01</b><div><strong>Conte o que você precisa</strong><p>Busque um serviço ou publique seu pedido em poucos minutos.</p></div></li><li><b>02</b><div><strong>Conecte-se com pessoas reais</strong><p>Veja perfis, avaliações e converse direto pelo WhatsApp.</p></div></li><li><b>03</b><div><strong>Resolva e avalie</strong><p>Depois do serviço, conte como foi e fortaleça a comunidade.</p></div></li></ol></section>
    <section className="section" id="profissionais"><div className="heading"><div><p className="eyebrow"><i />Gente que faz</p><h2>Talentos da<br /><em>sua região.</em></h2></div></div><p className="demo-note">Perfis ilustrativos para demonstração da plataforma.</p><div className="profiles">{[["AM", "Ana M.", "Faxina & organização", "4,9"], ["RS", "Rafael S.", "Elétrica residencial", "5,0"], ["JL", "João L.", "Pequenos fretes", "4,8"]].map(([, name, job, rating], index) => <article className={`profile tone-${index}`} key={name}><div className="avatar"><img src={`/brand/${["profile-cleaning", "profile-electric", "profile-delivery"][index]}.png`} width="640" height="360" alt="" loading="lazy" /></div><div><h3>{name}</h3><p>{job}</p></div><b title="Avaliação ilustrativa">★ {rating}</b><footer>Atende sua cidade <a href="#anunciar">Ver perfil →</a></footer></article>)}</div></section>
    <section className="join" id="anunciar"><div><p className="eyebrow light"><i />É a sua vez</p><h2>Seu trabalho merece<br /><em>ser encontrado.</em></h2><p>Crie seu perfil, publique uma oportunidade ou encontre ajuda para hoje.</p></div><div><a className="white-button" href="mailto:contato@pontual.local">Criar meu anúncio →</a><a className="outline-button" href="#inicio">Preciso de um serviço</a><small>É simples, rápido e você começa grátis.</small></div></section>
    <footer className="site-footer"><a className="brand" href="#inicio"><img className="brand-mark" src="/brand/logo-mark.png" width="42" height="42" alt="" />Pontual</a><p>Feito para fortalecer o que é local.</p><span>© 2026 Pontual</span></footer>
  </main>;
}
