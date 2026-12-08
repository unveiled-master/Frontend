import { useEffect, useState, type ReactNode } from 'react';
import styles from './infiniteCarousel.module.css';

const carouselItems: ReactNode[] = [
  <div key='1' className={styles.green} id='1'>GREEN</div>,
  <div key='2' className={styles.yellow} id='2'>YELLOW</div>,
  <div key='3' className={styles.red} id='3'>RED</div>,
  <div key='4' className={styles.blue} id='4'>BLUE</div>,
  <div key='5' className={styles.green} id='5'>GREEN</div>,
  <div key='6' className={styles.yellow} id='6'>YELLOW</div>,
  <div key='7' className={styles.red} id='7'>RED</div>,
  <div key='8' className={styles.blue} id='8'>BLUE</div>,
]

export default function InfiniteCarousel() {
  const [scrollLength, setScrollLength] = useState<number>(0);
  
  useEffect(() => {
    const activeCard = document.getElementById(String(3));
    console.log(activeCard);
    activeCard?.scrollIntoView({behavior: 'instant'});
    return;
  }, [])

  useEffect(() => {
    const activeCard = document.getElementById(String(3));
    const nextCard = document.getElementById(String(5));
    const track = document.querySelector(
      `.${styles.track}`
    ) as HTMLElement;

    if (!track) return;

    function watchScroll() {
      const scrollLeft = track.scrollLeft;
      setScrollLength(scrollLeft);
      const percentage = (scrollLeft / track.clientWidth) * 100;
      console.log(percentage);

      if(percentage >= 599){
        activeCard?.scrollIntoView({behavior: 'instant'});
      } else if(percentage === 0){
        nextCard?.scrollIntoView({behavior: 'instant'})
      }
    }

    track.addEventListener("scroll", watchScroll);

    return () => {
      track.removeEventListener("scroll", watchScroll);
    };
  }, []);

  return (
    <main className={styles.wrapper}>
      <section className={styles.track}>
        {carouselItems?.map((item) => { return item })}
      </section>
    </main>
  )
}