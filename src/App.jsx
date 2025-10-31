import CloudIcon from "@mui/icons-material/Cloud";
import { Button, Container, Typography } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import axios from "axios";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "./App.css";

import moment from "moment/min/moment-with-locales";

// import moment from 'moment';
// import "moment/dist/locale/ar"

const theme = createTheme({
  typography: {
    fontFamily: ["Marhey"],
  },
});

let cancelAxios = null;


function App() {

  const { t, i18n } = useTranslation()

  // const dateAndTime = moment().format("MMMM Do YYYY, h:mm:ss a")

  const [date, setDate] = useState()
  const [day, setDay] = useState()

  const [apiData, setApiData] = useState({
    country: "",
    temp: null,
    description: '',
    min: null,
    max: null,
    icon: null
  })

  useEffect(() => {
    setDate(moment().format("YYYY/MM/DD"))
    setDay(moment().format("dddd"))
    axios.get(
      "https://api.openweathermap.org/data/2.5/weather?lat=33.51&lon=36.28&appid=e1ae373c2018079e24ab991c2038431a",
      {
        cancelToken: new axios.CancelToken((cancel) => {
          cancelAxios = cancel
        })
      }
    )
      .then((response) => {
        // console.log(response.data);
        // setApiData(response.data)
        setApiData({
          ...apiData,
          country: response.data.name,
          temp: Math.round(response.data.main.temp - 272.15),
          description: response.data.weather[0].description,
          min: Math.round(response.data.main.temp_min - 272.15),
          max: Math.round(response.data.main.temp_max - 272.15),
          icon: `https://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`
        })
      })
      .catch((error) => {
        console.log(error);
        return () => {
          cancelAxios()
        }
      })
  }, []);

  console.log(apiData);

  return (
    <>
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          <div
            style={{
              height: "100vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center ",
              alignItems: "center",
            }}
          >
            <div
              id="card"
              style={{
                backgroundColor: "rgb(28 52 91 / 36%)",
                width: "100%",
                color: "#fff",
                padding: "25px",
                borderRadius: "15px",
                boxShadow: "0px 11px 1px rgba(0, 0, 0, 0.05)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "20px",
                  alignItems: "end",
                  marginBottom: "20px",
                }}
                dir={i18n.language === "ar" ? "rtl" : "ltr"}
                id="content"
              >
                <Typography variant="h2">
                  {/* {apiData.country} */}
                  {t('country')}
                </Typography>
                <div style={{ display: "flex", flexDirection: 'column' }}>
                  <Typography variant="h5">{day}</Typography>
                  <Typography variant="h5">{date}</Typography>
                </div>
              </div>

              <hr />

              <div
                dir={i18n.language === "ar" ? "rtl" : "ltr"}
                style={{
                  display: "flex",
                  backgroundColor: "",
                  justifyContent: "space-between",
                  marginTop: "20px",
                }}
              >
                <div id="degree_description" style={{ display: "flex" }}>
                  <div>
                    <div style={{ display: 'flex' }}>
                      <Typography variant="h1" style={{ textAlign: "right" }}>
                        {apiData.temp}
                      </Typography>
                      <img src={apiData.icon} alt="" />
                    </div>
                    <Typography variant="h6">{t(apiData.description)}</Typography>
                    <div
                      style={{
                        display: "flex",
                        gap: "20px",
                        marginTop: "10px",
                      }}
                    >
                      <h5>{t('minimum')}: {apiData.min}</h5>
                      <h5>|</h5>
                      <h5>{t('maximum')}: {apiData.max}</h5>
                    </div>
                  </div>
                </div>
                <CloudIcon
                  style={{
                    fontSize: "200px",
                    color: "#fff",
                  }}
                />
              </div>
            </div>

            <div style={{ width: "100%", marginTop: "20px" }}>
              <Button
                variant="text"
                style={{ color: '#ffffffc2' }}
                onClick={() => {
                  i18n.language === "ar" ? i18n.changeLanguage("en") : i18n.changeLanguage("ar")
                  moment.locale(i18n.language)
                  setDate(moment().format("YYYY/MM/DD"))
                  setDay(moment().format("dddd"))
                }}
              >
                {i18n.language === "ar" ? "إنجليزي" : " عربي"}
              </Button>
            </div>
          </div>
        </Container>
      </ThemeProvider>
    </>
  );
}

export default App;