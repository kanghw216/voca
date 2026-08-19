// import dummy from "../db/data.json";
import { useParams } from "react-router-dom";
import Word from "../component/Word"
import useFetch from '../hooks/useFetch'

export default function Day() {

  const { day } = useParams(); // 주소창에 있는 문자열이 useParams()를 통해서 들어온다
  const words = useFetch(`http://localhost:3001/words?day=${day}`)

  return (
  <>
    <h2>Day {day}</h2>
    {words.length === 0 && (<span>Loading...</span>)}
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