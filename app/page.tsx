import Image from "next/image";

const navigation = ["About", "Features", "Pricing", "Testimonials", "Help"];

const stats = [
  { icon: "/images/user.png", value: "90+", label: "Users", alt: "User" },
  {
    icon: "/images/location.png",
    value: "30+",
    label: "Locations",
    alt: "Location pin",
  },
  {
    icon: "/images/Server.png",
    value: "50+",
    label: "Servers",
    alt: "Server",
  },
];

const features = [
  { icon: "/images/Group 1120.png", text: "Powerfull online protection." },
  { icon: "/images/Group 1121.png", text: "Internet without borders." },
  { icon: "/images/Group 1122.png", text: "Supercharged VPN" },
  { icon: "/images/bx_bxs-check-circle.png", text: "No specific time limits." },
];

const plans = [
  {
    name: "Free Plan",
    illustration: "/images/Free.png",
    featureImage: "/images/Group 1254.png",
    featureHeight: 150,
    price: "Free",
    cardImage: "/images/Rectangle 253.png",
  },
  {
    name: "Standard Plan",
    illustration: "/images/Standard.png",
    featureImage: "/images/Group 1253.png",
    featureHeight: 190,
    price: "$9",
    suffix: " / mo",
    cardImage: "/images/Rectangle 254.png",
  },
  {
    name: "Premium Plan",
    illustration: "/images/Premium.png",
    featureImage: "/images/Group 1252.png",
    featureHeight: 230,
    price: "$12",
    suffix: " / mo",
    cardImage: "/images/Rectangle 255.png",
    active: true,
  },
];

const footerColumns = [
  {
    title: "Product",
    links: ["Download", "Pricing", "Locations", "Server", "Countries", "Blog"],
  },
  {
    title: "Engage",
    links: [
      "LaslesVPN ?",
      "FAQ",
      "Tutorials",
      "About Us",
      "Privacy Policy",
      "Terms of Service",
    ],
  },
  {
    title: "Earn Money",
    links: ["Affiliate", "Become Partner"],
  },
];

export default function Home() {
  return (
    <main className="landing-page">
      <div className="page-shell">
        <header className="site-header">
          <a className="logo" href="#" aria-label="LaslesVPN home">
            <Image
              src="/images/Logo.png"
              alt="LaslesVPN"
              width={149}
              height={37}
              priority
            />
          </a>

          <nav className="main-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a href={`#${item.toLowerCase()}`} key={item}>
                {item}
              </a>
            ))}
          </nav>

          <div className="auth-actions">
            <a className="sign-in" href="#sign-in">
              Sign In
            </a>
            <a className="sign-up" href="#sign-up" aria-label="Sign Up">
              <Image
                src="/images/signup.png"
                alt="Sign Up"
                width={150}
                height={45}
              />
            </a>
          </div>
        </header>

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">
              Want anything to be easy with <strong>LaslesVPN.</strong>
            </h1>
            <p>
              Provide a network for all your needs with ease and fun using{" "}
              <strong>LaslesVPN</strong> discover interesting features from us.
            </p>
            <a className="get-started" href="#get-started" aria-label="Get Started">
              <Image
                src="/images/get started.png"
                alt="Get Started"
                width={320}
                height={168}
              />
            </a>
          </div>

          <Image
            className="hero-illustration"
            src="/images/Illustration 1 (1).png"
            alt="A person using LaslesVPN on a laptop"
            width={612}
            height={383}
            priority
          />
        </section>

        <section className="stats" aria-label="LaslesVPN network statistics">
          {stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <Image src={stat.icon} alt={stat.alt} width={55} height={55} />
              <div className="stat-copy">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="features-section" id="features" aria-labelledby="features-title">
          <Image
            className="features-illustration"
            src="/images/Illustration 2.png"
            alt="A person enjoying the features available with LaslesVPN"
            width={509}
            height={415}
          />

          <div className="features-copy">
            <h2 id="features-title">We Provide Many Features You Can Use</h2>
            <p>
              You can explore the features that we provide with fun and have
              their own functions each feature.
            </p>
            <ul className="features-list">
              {features.map((feature) => (
                <li key={feature.text}>
                  <Image src={feature.icon} alt="" width={24} height={24} />
                  <span>{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pricing-intro" id="pricing" aria-labelledby="pricing-title">
          <h2 id="pricing-title">Choose Your Plan</h2>
          <p>
            Let&apos;s choose the package that is best for you and explore it
            happily and cheerfully.
          </p>
        </section>

        <section className="plans" aria-label="VPN subscription plans">
          {plans.map((plan) => (
            <article className={`plan-card${plan.active ? " active" : ""}`} key={plan.name}>
              <Image
                className="plan-background"
                src={plan.cardImage}
                alt=""
                width={330}
                height={760}
              />
              <Image
                className="plan-illustration"
                src={plan.illustration}
                alt=""
                width={146}
                height={166}
              />
              <h3>{plan.name}</h3>
              <Image
                className="plan-features"
                src={plan.featureImage}
                alt={`${plan.name} included features`}
                width={191}
                height={plan.featureHeight}
              />
              <p className="plan-price">
                <strong>{plan.price}</strong>
                {plan.suffix && <span>{plan.suffix}</span>}
              </p>
              {plan.active ? (
                <a className="select-button premium-select" href="#select-premium">
                  <Image
                    src="/images/select_red.png"
                    alt="Select"
                    width={236}
                    height={153}
                  />
                </a>
              ) : (
                <a className="select-button" href={`#select-${plan.name.split(" ")[0].toLowerCase()}`}>
                  <Image src="/images/select.png" alt="Select" width={178} height={45} />
                </a>
              )}
            </article>
          ))}
        </section>

        <section className="global-network" aria-labelledby="global-network-title">
          <div className="global-network-copy">
            <h2 id="global-network-title">
              Huge Global Network
              <br />
              of Fast VPN
            </h2>
            <p>
              See <strong>LaslesVPN</strong> everywhere to make it easier for you
              when you move locations.
            </p>
          </div>
          <Image
            className="global-network-map"
            src="/images/Huge Global.png"
            alt="LaslesVPN global server locations across the world"
            width={1060}
            height={538}
          />
        </section>

        <section className="sponsors" aria-label="Companies using LaslesVPN">
          <Image
            src="/images/Sponsored.png"
            alt="Netflix, Reddit, Amazon, Discord and Spotify"
            width={1136}
            height={209}
          />
        </section>

        <section className="testimonials" id="testimonials" aria-label="Customer testimonials">
          <Image
            src="/images/Group 1173.png"
            alt="Trusted by thousands of happy customers"
            width={1364}
            height={655}
          />
        </section>

        <section className="subscribe" aria-label="Subscribe for special features">
          <Image
            src="/images/Group 1210.png"
            alt="Subscribe now to get special features"
            width={1140}
            height={233}
          />
        </section>

        <footer className="site-footer" id="help">
          <div className="footer-brand">
            <Image src="/images/Logo.png" alt="LaslesVPN" width={149} height={37} />
            <p>
              <strong>LaslesVPN</strong> is a private virtual network that
              <br />
              has unique features and has high security.
            </p>
            <div className="social-links" aria-label="Social media">
              <a href="#facebook" aria-label="Facebook">
                <Image src="/images/Facebook.png" alt="" width={70} height={70} />
              </a>
              <a href="#twitter" aria-label="Twitter">
                <Image src="/images/Twitter.png" alt="" width={70} height={70} />
              </a>
              <a href="#instagram" aria-label="Instagram">
                <Image src="/images/Instagram.png" alt="" width={70} height={70} />
              </a>
            </div>
            <p className="copyright">©2020LaslesVPN</p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            {footerColumns.map((column) => (
              <div className="footer-column" key={column.title}>
                <h2>{column.title}</h2>
                {column.links.map((link) => (
                  <a href="#" key={link}>
                    {link}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </footer>
      </div>
    </main>
  );
}
