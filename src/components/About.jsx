import profilePhoto from "../assets/img/profile-sky-knit-v2.png";

export default function About() {
  return (
    <section className="about-section section" id="about">
      <div className="shell about-grid">
        <div className="about-art">
          <img
            className="profile-photo"
            src={profilePhoto}
            alt="웹 퍼블리셔 최희원 프로필 사진"
          />
        </div>
        <div className="about-copy">
          <div className="eyebrow">THE PERSON BEHIND THE SCREEN</div>
          <h2>
            사용자를 생각하고
            <br />
            디테일을 채우는
            <br />
            <em>웹 퍼블리셔.</em>
          </h2>
          <p>
            안녕하세요, 웹 퍼블리셔 최희원입니다.
            <br />
            데이터스트림즈와 임팩시스에서 공공기관 홈페이지와 데이터 포털,
            관리자 시스템부터 React 기반 서비스까지 다양한 화면을 작업했습니다.
          </p>
          <p>
            화면을 만드는 것에서 그치지 않고, 운영 과정에서 필요한 변경과 오류를
            살피며 더 편리한 사용자 경험을 고민합니다.
          </p>
          <a className="text-link" href="#approach">
            제가 하는 일 살펴보기 <span>↗</span>
          </a>
        </div>
      </div>
      <div className="shell values">
        <div>
          <span>01</span>
          <h3>구조를 생각합니다</h3>
          <p>
            다양한 화면에 적용할 수 있도록 공통 스타일과 컴포넌트를 정리합니다.
          </p>
        </div>
        <div>
          <span>02</span>
          <h3>사용자를 생각합니다</h3>
          <p>
            복잡한 데이터와 콘텐츠도 쉽고 편하게 사용할 수 있는 화면을 만듭니다.
          </p>
        </div>
        <div>
          <span>03</span>
          <h3>끝까지 살펴봅니다</h3>
          <p>
            운영 변경 사항을 반영하고 화면 오류와 검수 항목을 꼼꼼히 확인합니다.
          </p>
        </div>
      </div>
    </section>
  );
}
