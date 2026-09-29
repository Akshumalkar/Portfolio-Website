import { Helmet } from "react-helmet-async";

const SEO = () => {
  return (
    <Helmet>
      <title>Akshay Malkar — Full Stack Developer & DevOps Engineer</title>
      <meta
        name="description"
        content="Akshay Malkar is a Full Stack Developer and DevOps Engineer specializing in scalable web systems, Linux administration, Docker containerization, FastAPI, React, and automated CI/CD pipelines."
      />
      <meta
        name="keywords"
        content="Akshay Malkar, Full Stack Developer, DevOps Engineer, Cloud Engineer, Linux System Administrator, React Developer, FastAPI, Docker, Prometheus, Grafana, CI/CD"
      />
      <meta property="og:title" content="Akshay Malkar — Full Stack Developer & DevOps Engineer" />
      <meta
        property="og:description"
        content="Building high-performance web applications, resilient Linux infrastructure, and automated cloud workflows."
      />
      <meta property="og:type" content="website" />
      <meta name="theme-color" content="#050811" />
    </Helmet>
  );
};

export default SEO;