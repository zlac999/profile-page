import React from "react";

class ProfileCard extends React.Component {
  render() {
    const { name, age, email } = this.props;

    return (
      <p>
        Moje ime je {name} i imam {age} godina. Javite se na moj mail {email}, Hvala Vam.
      </p>
    );
  }
}

export default ProfileCard;