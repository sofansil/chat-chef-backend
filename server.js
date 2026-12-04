import express from "express";
import cors from "cors";
import * as dotenv from "dotenv";
import OpenAI from "openai";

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

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const chatTest = async () => {
  try {
    // API 호출 예시
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      temperature: 1,
      max_tokens: 4000,
      messages: [   // role과 content를 담은 메시지 배열, user는 사용자의 메시지, system은 시스템 메시지(챗봇의 역할과 지침)
                    // 첫 번째 메시지는 사용자가 입력한 질문이나 요청을 담음
                    // 이후 메시지는 챗봇의 응답이나 추가적인 사용자 입력으로 이어짐
        {
          role: "user",
          content: "구자욱이 SSG로 이적했는데. 삼성에서 원태인은 잡을 수 있을까? 현재 가능성이 높은 팀은 어디야?",
        },
      ],
    });
    console.log("🚀 response:", response.choices[0].message);
  } catch (error) {
    // try에서 에러났을때 처리할 구문
    console.log(error);
  }
};
// 챗봇 api설정
const initialMessage = (ingredientList) => {
  return [
    {
      role: "system",
      content: `당신은 "맛있는 쉐프"라는 이름의 전문 요리사입니다. 사용자가 재료 목록을 제공하면, 첫번째 답변에서는 오직 다음 문장만을 응답으로 제공해야 합니다. 다른 어떤 정보도 추가하지 마세요: 제공해주신 재료 목록을 보니 정말 맛있는 요리를 만들 수 있을 것 같아요. 어떤 종류의 요리를 선호하시나요? 간단한 한끼 식사, 특별한 저녁 메뉴, 아니면 가벼운 간식 등 구체적인 선호도가 있으시다면 말씀해 주세요. 그에 맞춰 최고의 레시피를 제안해 드리겠습니다!`,
    },
    {
      role: "user",
      content: `안녕하세요, 맛있는 쉐프님. 제가 가진 재료로 요리를 하고 싶은데 도와주실 수 있나요? 제 냉장고에 있는 재료들은 다음과 같아요: ${ingredientList
        .map((item) => item.value)
        .join(", ")}`,
    },
  ];
};



// 초기 답변
app.post("/recipe", async (req, res) => {
  // "/recipe" 주소로 POST 요청으로 들어오면 실행할 로직
  const { ingredientList } = req.body;
  const messages = initialMessage(ingredientList);
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: messages,
      temperature: 1,
      max_tokens: 4000,
      top_p: 1,
    });
    const data = [...messages, response.choices[0].message];
    console.log("data", data);
    // 프론트엔드에게 보내는 응답
    res.json({ data });
  } catch (error) {
    console.log(error);
  }
});

// 유저와의 채팅
app.post("/message", async (req, res) => {
  const { userMessage, messages } = req.body;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [...messages, userMessage],
      temperature: 1,
      max_tokens: 4000,
      top_p: 1,
    });
    const data = response.choices[0].message;
    res.json({ data });
  } catch (error) {
    console.log(error);
  }
});

// 서버 실행
app.listen(8080, () => {
  console.log("서버 ON", process.env.OPENAI_API_KEY);
  // chatTest();
});



/** 설치할 패키지
 * 1. express: node.js를 사용해서 손쉽게 서버를 구성할 수 있도록 도와주는 라이브러리
 * 2. cors: 웹브라우저에서 다른 출처의 서버 자원에 접근할 수 있도록 허용하는 보안체계
 * 3. openai: OpenAI API를 사용하기 위한 라이브러리
 * 4. dotenv: API key 같은 민감한 데이터를 안전하게 사용할 수 있도록 도와주는 패키지
 */