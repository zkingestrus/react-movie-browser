import React from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import styles from './MovieDetail.module.css';

// 函数组件包装器用于获取路由参数
function MovieDetailWrapper() {
  const { movieId } = useParams();
  return <MovieDetail movieId={movieId} />;
}

class MovieDetail extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      movie: null,
      allMovies: []
    };
  }

  async componentDidMount() {
    try {
      const response = await axios.get('/data.json');
      const movies = response.data.data;
      const currentMovie = movies.find(
        movie => movie.movieId.toString() === this.props.movieId
      );
      
      this.setState({ 
        movie: currentMovie,
        allMovies: movies
      });
    } catch (error) {
      console.error('获取电影数据失败:', error);
    }
  }

  render() {
    const { movie, allMovies } = this.state;

    if (!movie) {
      return <div>加载中...</div>;
    }

    return (
      <div className={styles.movieDetail}>
        <div className={styles.container}>
          <Link to="/" className={styles.backButton}>返回首页</Link>
          
          <div className={styles.movieContent}>
            <div className={styles.moviePoster}>
              <img src={movie.image} alt={movie.name} />
              <div className={styles.movieBasicInfo}>
                <h1 className={styles.movieTitle}>{movie.name}</h1>
                <p className={styles.country}>中国 | {movie.showTime.replace('上映：', '')}</p>
                <p className={styles.genre}>{movie.type.replace('类型: ', '')}</p>
                <p className={styles.director}>{movie.director}</p>
                <p className={styles.actors}>{movie.actor}</p>
              </div>
            </div>
            
            <div className={styles.movieDescription}>
              <p>{movie.desc}</p>
            </div>
            
            <div className={styles.movieGallery}>
              <h3>电影海报</h3>
              <div className={styles.posterGrid}>
                {movie.posterlist && movie.posterlist.map((poster, index) => (
                  <img 
                    key={index} 
                    src={poster} 
                    alt={`${movie.name} 海报 ${index + 1}`}
                    className={styles.posterImage}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default MovieDetailWrapper; 