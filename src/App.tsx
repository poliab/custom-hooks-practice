import { useState } from "react"
import './App.css'
 
function useToggle(initialValue: boolean) {
  const [isOn, setIsOn] = useState<boolean>(initialValue)
  const toggle = () => {
    setIsOn(!isOn)
  }
  const reset = () => {
    setIsOn(initialValue)
  }
  return {
    isOn,
    toggle,
    setIsOn,
    reset
  }
}

function useText(initialText: string) {
  const [text, setText] = useState<string>(initialText)
  const clear = () => setText('')

  const toUpperCase = () => setText((prev: string) =>
    prev.toUpperCase()
  )
  const toLowerCase = () => setText((prev: string) =>
    prev.toLowerCase()
  )
  return {
    text,
    setText,
    clear,
    toUpperCase,
    toLowerCase
  }
}

export function GreetingCard() {
  const { text, setText, clear, toUpperCase, toLowerCase } = useText("Привіт!")
  return (
    <div className="card">
      <p>💬 {text}</p>
      <div className="button-group">
        <button onClick={toUpperCase}>ГОЛОСНО</button>
        <button onClick={toLowerCase}>тихо</button>
        <button className="primary" onClick={() => { setText('Ласкаво просимо!') }}>Сказати 'Ласкаво просимо!'</button>
        <button onClick={clear}>Мовчати</button>
      </div>
    </div>
  )
}

export function TitleEditor() {
  const { text, setText, clear, toUpperCase, toLowerCase } = useText("Заголовок статті")

  return (
    <div className="card">
      <h2>{text}</h2>
      <div className="button-group">
        <button onClick={toUpperCase}>ВЕРХНІЙ РЕГІСТР</button>
        <button onClick={toLowerCase}>нижній регістр</button>
        <button className="primary" onClick={() => { setText('Новий заголовок') }}>Змінити заголовок</button>
        <button onClick={clear}>Очистити</button>
      </div>
    </div>
  )
}

export function NotificationSwitch() {
  const { isOn, toggle, setIsOn, reset } = useToggle(true)

  return (
    <div className="card">
      <div>{isOn ? <p>🔔 Сповіщення увімкнено</p> : <p>🔕 Сповіщення вимкнено</p>}</div>
      <div className="button-group">
        <button className="primary" onClick={toggle}>Переключити</button>
        <button onClick={() => { setIsOn(true) }}>Увімкнути</button>
        <button onClick={reset}>Скинути за замовчуванням</button>
      </div>
    </div>
  )
}

export function VisibilityToggle() {
  const { isOn, setIsOn } = useToggle(false)

  return (
    <div className="card">
      <h2>Таємне повідомлення</h2>
      <div style={{ minHeight: '40px' }}>
        {isOn ? <p>🎉 Це таємне повідомлення!</p> : <p style={{ color: '#aaa' }}>*** текст приховано ***</p>}
      </div>
      <div className="button-group">
        <button className="primary" onClick={() => { setIsOn(true) }}>Показати</button>
        <button onClick={() => { setIsOn(false) }}>Приховати</button>
      </div>
    </div>
  )
}

export const LightSwitch = () => {
  const { isOn, toggle } = useToggle(false)

  return (
    <div className="card">
      <h2>{isOn ? "💡 Світло увімкнено" : "🌙 Світло вимкнено"}</h2>
      <div className="button-group">
        <button className="primary" onClick={toggle}>Переключити світло</button>
      </div>
    </div>
  )
}
 
export const TogglePage = () => {
  return (
    <div className="page-container">
      <h1 style={{ textAlign: 'center', color: '#1a1a1a', marginBottom: '10px' }}>Кастомні хуки (Демо)</h1>
      <LightSwitch />
      <VisibilityToggle />
      <NotificationSwitch />
      <TitleEditor />
      <GreetingCard />
    </div>
  )
}