import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import questions from "./content/questions.json";
import { award, giftGoal, restore } from "./game/progress";
import { drawQuestion, Quiz } from "./interactions/Quiz";
import { Tree } from "./tree/Tree";
import "./style.css";

const key = "christmas-tree.progress.v1";
function readProgress() {
  try {
    return restore(
      JSON.parse(localStorage.getItem(key) || "[]"),
      questions.map((q) => q.id),
    );
  } catch {
    return [];
  }
}
function App() {
  const [done, setDone] = useState(readProgress);
  const [question, setQuestion] = useState<ReturnType<
    typeof drawQuestion
  > | null>(null);
  const complete = done.length === giftGoal;
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(done));
    } catch {
      /* Storage is optional. */
    }
  }, [done]);
  function open() {
    if (!complete) setQuestion(drawQuestion(done));
  }
  return (
    <div className="page">
      <header>
        <span className="brand">✶</span> 冬夜圣诞树
      </header>
      <main>
        <section className="intro">
          <div className="date">
            DECEMBER <b>25</b>
          </div>
          <h1>
            {complete ? (
              <>
                merry{" "}
                <br />
                <em>Christmas</em>
              </>
            ) : (
              <>
                点亮你的
                <br />
                <em>圣诞树</em>
              </>
            )}
          </h1>
          <p>
            {complete
              ? "五份礼物都已挂好，树顶的星星为你而亮。"
              : "每答对一道数理题，就挂上一份礼物。集齐五份，点亮树顶的星星。"}
          </p>
          <button
            className="primary"
            onClick={() => (complete ? setDone([]) : open())}
          >
            {complete ? "再装饰一次" : "挂一份礼物"} <span>↗</span>
          </button>
          <div className="progress" role="status">
            <span>已挂礼物</span>{" "}
            <strong>
              {done.length} / {giftGoal}
            </strong>
            <div className="meter">
              {Array.from({ length: giftGoal }, (_, i) => (
                <i key={i} className={i < done.length ? "filled" : ""} />
              ))}
            </div>
            {complete && <span className="sr">merry Christmas</span>}
          </div>
        </section>
        <div className="scene">
          <span className="corner tl">✧</span>
          <span className="corner br">✧</span>
          <button
            className="tree"
            disabled={complete}
            aria-label="点击圣诞树回答问题"
            onClick={open}
          >
            <Tree count={done.length} />
          </button>
        </div>
      </main>
      {question && (
        <Quiz
          question={question}
          onClose={() => setQuestion(null)}
          onSuccess={() => {
            setDone((prev) => award(prev, question.id));
            setQuestion(null);
          }}
        />
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
