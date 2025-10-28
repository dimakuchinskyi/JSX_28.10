import React from 'react';

// Версія, яка відповідає скріну: Parent -> Child -> UserProfile
function UserProfile({ userName }) {
  return (
    <div className="user-profile">
      <h2>Профіль користувача</h2>
      <p>Ім'я: {userName}</p>
    </div>
  );
}

function Child({ userName }) {
  return (
    <div className="child">
      {/* передаємо далі */}
      <UserProfile userName={userName} />
    </div>
  );
}

function Parent({ userName }) {
  return (
    <div className="parent">
      {/* може щось додати або обробити */}
      <Child userName={userName} />
    </div>
  );
}

export default function UserPropDrill({ userName }) {
  return (
    <div className="prop-drill">
      <h4>Prop-drilling demo (ім'я проходить через 3 рівні)</h4>
      <Parent userName={userName} />
    </div>
  );
}
