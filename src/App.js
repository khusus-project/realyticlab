import { useEffect, useState } from "react";
import "./App.css";
import Footer from "./components/Footer/Footer";
import NavigationBar from "./components/Header/NavigationBar";
import axios from "axios";
import MainRoutes from "./features/MainRoutes";
import { useSelector } from "react-redux";
import { Container, Image, Row } from "react-bootstrap";

function App() {
  const { initialized } = useSelector((state) => state.async);
  const [templateData, setTemplateData] = useState([]);
  const [loading, setLoading] = useState(false);

  console.log(templateData)

  async function getTemplateData() {
    const wordpressTemplateAPI =
      "https://realyticlab.local/wp-json/theme/v1/info";
    setLoading(true);
    try {
      const response = await axios.get(wordpressTemplateAPI);
      setTemplateData(response);
      setLoading(false);
      console.log(response);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getTemplateData();
  }, []);

  return (
    <>
      <NavigationBar title={templateData?.data?.site_title} loading={loading} />
      <Row>
        <Container fluid className="bg-red">
          <Image src="" alt="" />
        </Container>
        <Container className="p-2">
          <MainRoutes initialized={initialized} />
        </Container>
      </Row>

      <Footer />
    </>
  );
}

export default App;
