// import dummy from "../db/data.json";
import { useParams } from "react-router-dom";
import Word from "../component/Word"
import { useState, useEffect } from 'react';

export default function Day() {

  const { day } = useParams(); // 주소창에 있는 문자열이 useParams()를 통해서 들어온다
  // const wordlist = dummy.words.filter(word => word.day === Number(day))
  const [words, setWords] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3001/words?day=${day}`)
      .then(res => {
        return res.json();
      })
      .then(data => {
        setWords(data)
      })
  }, [day])


  return (
  <>
    <h2>Day {day}</h2>
    <table>
      <tbody>
        {words.map(word => (
          <Word word={word} key="word.id"/>
        ))}
      </tbody>
    </table>
  </>
  )
}