import { type FC } from 'react'
import { useNavigate } from 'react-router'

const NotFound: FC = () => {
  const navigate = useNavigate()

  return (
    <>
      <div>Page Not Found</div>

      <div onClick={() => navigate('/')}>Back to Home</div>
    </>
  )
}

export { NotFound }
