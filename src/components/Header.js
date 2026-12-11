import React from 'react';
import styles from './Header.module.css';

class Header extends React.Component {
  render() {
    return (
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.nav}>
            <span className={`${styles.navItem} ${styles.active}`}>正在热映</span>
            <span className={styles.navItem}>即将上映</span>
          </div>
        </div>
      </header>
    );
  }
}

export default Header; 