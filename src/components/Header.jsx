export default function Header() {
  return (
    <header className="header">
      <div className="shell header-inner">
        <a className="brand" href="#top">
          HEEWON<span>.</span>
        </a>
        <nav aria-label="주 메뉴">
          <a href="#work">프로젝트</a>
          <a href="#about">소개</a>
          <a href="#approach">하는 일</a>
          <a className="nav-contact" href="#contact">
            함께 이야기해요 <span>↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
