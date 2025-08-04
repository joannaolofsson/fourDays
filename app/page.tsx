// Homepage, dashboard wit loop summery

import styles from "./page.module.css";
import LoopPage from "./pages/loop/[id]/page";


export default function Home() {
  return (
    <div className={styles.page}>
      <LoopPage />
    </div>
  );
}
