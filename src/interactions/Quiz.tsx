import { useEffect, useRef } from "react";
import questions from "../content/questions.json";

export function drawQuestion(done: string[]) {
  const remaining = questions.filter((q) => !done.includes(q.id));
  return remaining[Math.floor(Math.random() * remaining.length)];
}

export function Quiz({
  question,
  onSuccess,
  onClose,
}: {
  question: (typeof questions)[number];
  onSuccess: () => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);
  return (
    <dialog ref={dialog} onCancel={onClose} aria-labelledby="question">
      <div className="dialog-head">
        <span>{question.subject}</span>
        <button aria-label="关闭题目" onClick={onClose}>
          ×
        </button>
      </div>
      <h2 id="question">{question.prompt}</h2>
      <div className="answers">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => {
              if (option === question.answer) onSuccess();
            }}
          >
            {option}
          </button>
        ))}
      </div>
    </dialog>
  );
}
