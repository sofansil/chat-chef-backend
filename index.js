import express from "express";
import cors from "cors";
import * as dotenv from "dotenv";

// Express 애플리케이션 객체 생성
// 이 객체를 통해 라우터 등록, 미들웨어 설정, 서버 실행 등을 할 수 있음
const app = express();

// env 설정
dotenv.config(); // 환경변수 로드

// CORS 설정
const corsOption = {
  origin: process.env.CLIENT_URL,
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"], // 응답헤더 설정
};
app.use(cors(corsOption)); // CORS 미들웨어 적용
app.use(express.json()); // JSON 요청 바디 파싱 미들웨어 적용

app.use(cors()); // cors(): 공란으로 두면 모든 출처에 대해 CORS 허용

// Json 설정
// 프론트엔드에서 받은 Json형태의 데이터를 자바스크립트 객체로 파싱(변환)하여 사용
app.use(express.json()); // for parsing application/jso
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded

// 서버 실행
app.listen(8080, () => {
  console.log("서버 ON", process.env.CLIENT_URL);
});

/** 설치할 패키지
 * 1. express: node.js를 사용해서 손쉽게 서버를 구성할 수 있도록 도와주는 라이브러리
 * 2. cors: 웹브라우저에서 다른 출처의 서버 자원에 접근할 수 있도록 허용하는 보안체계
 * 3. openai: OpenAI API를 사용하기 위한 라이브러리
 * 4. dotenv: API key 같은 민감한 데이터를 안전하게 사용할 수 있도록 도와주는 패키지
 */