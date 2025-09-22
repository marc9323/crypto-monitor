import { useState, useEffect } from 'react';
import HomePage from './pages/home';
import AboutPage from './pages/about';
import Header from './components/Header';
import { Routes, Route } from 'react-router';
import NotFoundPage from './pages/not-found';
import CoinDetailsPage from './pages/coin-details';


const API_URL = import.meta.env.VITE_API_URL;

const App = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [limit, setLimit] = useState(10);
  const [filter, setFilter] = useState('');

  const [sortBy, setSortBy] = useState('market_cap_desc');

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const res = await fetch(
          `${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
        );
        if(!res.ok) throw new Error('Failed to catch error.');
        const data = await res.json();
       // console.log(data);
        setCoins(data);
      } catch(err) {
        setError(err.message);
      } finally { // runs no matter what...
        setLoading(false);
      }
    }

    fetchCoins();
  }, [limit]); // run when mounts so use empty dep array

  // useEffect(() => {
  //   fetch(API_URL)
  //     .then((res) => {
  //       if (!res.ok) throw new Error('Failed to fetch data');
  //       return res.json();
  //     })
  //     .then((data) => {
  //       console.log(data);
  //       setCoins(data); // set coins state to data
  //       setLoading(false);
  //     })
  //     .catch((err) => {
  //       setError(err.message);
  //       setLoading(false);
  //     });
  // }, []); // run when mounts so use empty dep array

  

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<HomePage 
          coins={coins}
          filter={filter}
          setFilter={setFilter}
          limit={limit}
          setLimit={setLimit}
          sortBy={sortBy}
          setSortBy={setSortBy}
          loading={loading}
          error={error} />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/coin/:id' element={<CoinDetailsPage />} />
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
 
export default App;

// global state stored in App.jsx and passed down to components that need it.