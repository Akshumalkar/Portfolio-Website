import { Helmet } from "react-helmet-async";

const SEO = () => {
  return (
    <Helmet>
      <title>
        Akshay Malkar | Full Stack Developer
      </title>

      <meta
        name="description"
        content="Full Stack Developer specializing in React, FastAPI, DevOps, Linux, Docker, Prometheus and Grafana."
      />

      <meta
        name="keywords"
        content="Akshay Malkar, Full Stack Developer, React Developer, FastAPI, DevOps Engineer"
      />

      <meta
        property="og:title"
        content="Akshay Malkar Portfolio"
      />

      <meta
        property="og:description"
        content="Modern Full Stack Developer Portfolio"
      />

      <meta
        property="og:type"
        content="website"
      />
    </Helmet>
  );
};

export default SEO;