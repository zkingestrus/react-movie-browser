import React from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import styles from './MovieList.module.css';

class MovieList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      movies: []
    };
  }

  async componentDidMount() {
    try {
      const response = await axios.get('/data.json');
      this.setState({ movies: response.data.data });
    } catch (error) {
      console.error('获取电影数据失败:', error);
    }
  }

  render() {
    const { movies } = this.state;

    return (
      <div className={styles.movieList}>
        <div className={styles.container}>
          {movies.map(movie => (
            <div key={movie.movieId} className={styles.movieCard}>
              <img 
                src={movie.image} 
                alt={movie.name} 
                className={styles.movieImage}
              />
              <div className={styles.movieInfo}>
                <h3 className={styles.movieName}>{movie.name}</h3>
                <p className={styles.movieType}>{movie.type}</p>
                <p className={styles.movieDirector}>{movie.director}</p>
                <p className={styles.movieActor}>{movie.actor}</p>
                <p className={styles.movieShowTime}>{movie.showTime}</p>
                <Link 
                  to={`/movie/${movie.movieId}`}
                  className={styles.watchButton}
                >
                  观看
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default MovieList; 