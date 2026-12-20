import { useState } from 'react'
import FirstPage from './firstpage'
import SecondPage from './secondpage'
import ThirdPage from './thirdpage'
import FourthPage from './fourthpage'
import FifthPage from './fifthpage'
import SixthPage from './sixthpage'
import SeventhPage from './seventhpage'
import EighthPage from './eightpage'
import MusicPlayer from './musicplayer'

export default function App() {
  const [page, setPage] = useState('first')

  return (
    <>
      <MusicPlayer />
      {page === 'first' && (
        <FirstPage onEnter={() => setPage('second')} />
      )}
      {page === 'second' && (
        <SecondPage
          onBack={() => setPage('first')}
          onNext={() => setPage('third')}
        />
      )}
      {page === 'third' && (
        <ThirdPage
          onBack={() => setPage('second')}
          onNext={() => setPage('fourth')}
        />
      )}
      {page === 'fourth' && (
        <FourthPage
          onBack={() => setPage('third')}
          onNext={() => setPage('fifth')}
        />
         )}
      {page === 'fifth' && (
        <FifthPage
          onBack={() => setPage('fourth')}
          onNext={() => setPage('sixth')}
        />
         )}
      {page === 'sixth' && (
        <SixthPage
          onBack={() => setPage('fifth')}
          onNext={() => setPage('seventh')}
        />
        )}
      {page === 'seventh' && (
        <SeventhPage
          onBack={() => setPage('sixth')}
          onNext={() => setPage('eighth')}
        />
      )}
      {page === 'eighth' && (
        <EighthPage
          onBack={() => setPage('seventh')}
        />
      )}
    </>
  )
}
