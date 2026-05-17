import React, { useState } from 'react';
import type { QuizQuestion } from '../types';

const quizData: QuizQuestion[] = [
  {
    id: 1,
    question: 'TypeScript kullanılan bir React projesinde bileşen props değerlerini güvenceye almak için öncelikle hangisi tercih edilir?',
    options: ['PropTypes', 'Interface veya type tanımlamaları', 'try-catch blokları', 'CSS modülleri'],
    correctAnswer: 1,
    explanation: 'Interface ve type tanımları, bileşenin dışarıdan hangi veri yapısını kabul edeceğini derleme aşamasında kontrol eder.',
  },
  {
    id: 2,
    question: 'Bir props alanının zorunlu olmadığını belirtmek için TypeScript tarafında hangi işaret kullanılır?',
    options: ['Ünlem işareti (!)', 'Soru işareti (?)', 'Eşittir (=)', 'Çift nokta (::)'],
    correctAnswer: 1,
    explanation: 'Alan adından sonra kullanılan ? işareti, o değerin opsiyonel olduğunu gösterir. Bu durumda bileşen o prop gelmese de çalışabilir.',
  },
  {
    id: 3,
    question: 'useState içinde "loading", "success" ve "error" gibi sınırlı durumları modellemek için en uygun yaklaşım hangisidir?',
    options: ['any kullanmak', 'Union type kullanmak', 'Bütün değerleri string bırakmak', 'State kullanmamak'],
    correctAnswer: 1,
    explanation: 'Union type, state değerini belirlenen seçeneklerle sınırlar ve yanlış durum adlarını engeller.',
  },
  {
    id: 4,
    question: 'React veri akışında çocuk bileşenin üst bileşene bir olayı bildirmesi için genellikle ne kullanılır?',
    options: ['Callback prop', 'Global değişken', 'HTML yorum satırı', 'Sadece CSS class'],
    correctAnswer: 0,
    explanation: 'Callback prop, alt bileşenin bir olay gerçekleştiğinde üst bileşende tanımlı fonksiyonu çağırmasını sağlar.',
  },
  {
    id: 5,
    question: 'TSX dosyalarında görülen HTML benzeri yapıların teknik olarak doğru açıklaması nedir?',
    options: ['Tarayıcıya ham HTML olarak gider', 'JavaScript ifadelerine dönüşen JSX söz dizimidir', 'Sadece CSS üretir', 'TypeScript tarafından yok sayılır'],
    correctAnswer: 1,
    explanation: 'TSX içindeki JSX benzeri ifadeler derleme sürecinde JavaScript fonksiyon çağrılarına dönüştürülür.',
  },
  {
    id: 6,
    question: 'Bir bileşenin props listesi çok büyüdüğünde ilk kontrol edilmesi gereken tasarım sorusu hangisidir?',
    options: ['CSS dosyası silinmeli mi?', 'Bileşen birden fazla sorumluluk mu taşıyor?', 'React yerine başka dil mi kullanılmalı?', 'Tüm tipler any mi yapılmalı?'],
    correctAnswer: 1,
    explanation: 'Çok fazla props, bileşenin fazla iş üstlendiğini gösterebilir. Bu durumda bileşeni daha küçük parçalara ayırmak okunabilirliği artırır.',
  },
];

const QuizComponent: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const handleSelect = (optionIdx: number) => {
    if (selectedAns !== null) return;

    setSelectedAns(optionIdx);
    if (optionIdx === quizData[currentIdx].correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedAns(null);
    if (currentIdx + 1 < quizData.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedAns(null);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="quiz-box result-view">
        <h3>Test tamamlandı</h3>
        <p>Skorunu gördün; şimdi yanlış yaptığın konulara geri dönüp ilgili sekmeyi tekrar inceleyebilirsin.</p>
        <div className="score-badge">Skorunuz: {score} / {quizData.length}</div>
        <button className="action-btn" onClick={resetQuiz} type="button">Yeniden dene</button>
      </div>
    );
  }

  const currentQuestion = quizData[currentIdx];

  return (
    <div className="quiz-box">
      <div className="quiz-meta">Soru: {currentIdx + 1} / {quizData.length}</div>
      <h3 className="question-title">{currentQuestion.question}</h3>
      <div className="options-list">
        {currentQuestion.options.map((opt, idx) => {
          let stateClass = '';
          if (selectedAns !== null) {
            if (idx === currentQuestion.correctAnswer) stateClass = 'correct-opt';
            else if (idx === selectedAns) stateClass = 'wrong-opt';
            else stateClass = 'disabled-opt';
          }

          return (
            <button
              key={opt}
              className={`option-btn ${stateClass}`}
              onClick={() => handleSelect(idx)}
              disabled={selectedAns !== null}
              type="button"
            >
              {opt}
            </button>
          );
        })}
      </div>
      {selectedAns !== null && (
        <div className="answer-feedback">
          <strong>{selectedAns === currentQuestion.correctAnswer ? 'Doğru cevap.' : 'Bu cevap doğru değil.'}</strong>
          <span>{currentQuestion.explanation}</span>
        </div>
      )}
      {selectedAns !== null && (
        <button className="action-btn next-btn" onClick={handleNext} type="button">
          {currentIdx + 1 === quizData.length ? 'Sonuçları gör' : 'Sonraki soru'}
        </button>
      )}
    </div>
  );
};

export default QuizComponent;
