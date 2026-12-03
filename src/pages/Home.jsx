import { useState } from 'react'
import Hero from '../components/home/Hero.jsx'
import Loans from '../components/home/Loans.jsx'
import Steps from '../components/home/Steps.jsx'
import Papers from '../components/home/Papers.jsx'
import Questions from '../components/home/Questions.jsx'
import Callback from '../components/shared/Callback.jsx'

export default function Home() {
  const [plan, setPlan] = useState({ amount: 50000, months: 18, rate: 24 })
  const [loan, setLoan] = useState('')

  return (
    <>
      <Hero plan={plan} setPlan={setPlan} />
      <Loans onAsk={setLoan} />
      <Steps plan={plan} />
      <Papers />
      <Questions />
      <Callback amount={plan.amount} loan={loan} />
    </>
  )
}
