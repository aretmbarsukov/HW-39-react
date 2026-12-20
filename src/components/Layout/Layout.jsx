import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { AppBar } from '../AppBar/AppBar';
import { Loader } from '../Loader/Loader';
import styles from './Layout.module.css';

export const Layout = () => (
  <div className={styles.layout}>
    <AppBar />
    <main className={styles.main}>
      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
    </main>
    <footer className={styles.footer}>
      Книга контактів · React + Redux Toolkit
    </footer>
  </div>
);
