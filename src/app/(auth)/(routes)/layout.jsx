const AuthLayout = ({
    children
  }) => {
    return ( 
      <div className="min-h-screen h-full flex items-center justify-center">
        {children}
      </div>
     );
  }
   
  export default AuthLayout;