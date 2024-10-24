import Head from "next/head";
import { Toaster } from "react-hot-toast";
import Router from "next/router";
import NProgress from "nprogress";

Router.onRouteChangeStart = () => NProgress.start();
Router.onRouteChangeComplete = () => NProgress.done();
Router.onRouteChangeError = () => NProgress.done();

const Layout = ({ children }) => {
  return (
    <>
      <Head>
        {/* Required meta tags */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
        <title>Tap4Vendors</title>
      </Head>

      {children}

      <Toaster position="bottom-center" />
    </>
  );
};

export default Layout;
