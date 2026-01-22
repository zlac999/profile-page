import Header from "./Components/Header"
import ProfileCard from "./Components/ProfileCard"
import Footer from "./Components/Footer"


function App() {
    const user = {
    title : "Profile Page",
    name : "Ante",
    age : "18",
    email : "ante007@gmail.com",
    footerText : "Hvala Vam na vašem vremenu.",
  };

  return (
    <>
    <Header
      title={user.title}
    />
    <ProfileCard
      name={user.name}
      age={user.age}
      email={user.email}
    />
    <Footer
      footerText={user.footerText}
    />
    </>
  );
}

export default App;
