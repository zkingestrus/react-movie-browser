import React from 'react';
import styles from './Banner.module.css';

class Banner extends React.Component {
  render() {
    return (
      <div className={styles.banner}>
        <img 
          src="/images/haibao/haibao1.jpg" 
          alt="流浪地球" 
          className={styles.bannerImage}
        />
      </div>
    );
  }
}

export default Banner; 