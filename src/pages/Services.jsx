import { useState } from 'react'
import LoanDetails from '../components/services/LoanDetails.jsx'
import LoanMenu from '../components/services/LoanMenu.jsx'
import Callback from '../components/shared/Callback.jsx'

export default function Services() {
  const [loan, setLoan] = useState('')

  return (
    <>
      <LoanMenu />
      <LoanDetails onAsk={setLoan} />
      <Callback loan={loan} />
    </>
  )
}
