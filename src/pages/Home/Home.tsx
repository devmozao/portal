import { type FC, type JSX, useState } from 'react'
import { useNavigate } from 'react-router'

import { ReactLogo } from '@/assets'

const Home: FC = (): JSX.Element => {
  const [count, setCount] = useState(0)

  const navigate = useNavigate()

  return (
    <div>
      <h1>Vite + React/TS = EruptionJS</h1>
      <div>
        <button onClick={() => setCount((count) => count + 1)}>count is {count}</button>
        <p>
          Edit <code>src/pages/Home/Home.tsx</code> and save to test HMR
        </p>
      </div>
      <p>Click on the React logo to learn more</p>
      <ReactLogo />
      <button onClick={() => navigate('/about')}>Go to About</button>
    </div>
  )
}

export { Home }
