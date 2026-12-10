import Link from "next/link";
import classes from "./layout.module.css";

// Felles ramme for alle sider under /admin. Menyen øverst vises på både Meny og Allergener.
function AdminLayout({ children }) {
  return (
    <>
      <nav className={classes.nav}>
        <Link href="/admin" className={classes.lenke}>
          Meny
        </Link>
        <Link href="/admin/allergener" className={classes.lenke}>Allergener</Link>
      </nav>
      {children}
    </>
  );
}

export default AdminLayout;
