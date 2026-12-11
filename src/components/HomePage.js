import React from 'react';
import Header from './Header';
import Banner from './Banner';
import MovieList from './MovieList';

class HomePage extends React.Component {
  render() {
    return (
      <div>
        <Header />
        <Banner />
        <MovieList />
      </div>
    );
  }
}

export default HomePage; 