import { useState, useOptimistic } from "react";
import './UpdateInfo.css';

export function UpdateInfo() {
  const [name, setName] = useState('Sofiia');
  const [optimisticName, setOptimisticName] = useOptimistic(name);
  const [error, setError] = useState(false);

  async function updateName(name: any) {
    await new Promise((res, rej) => {
      setTimeout(res, 1000);
    });
    return name;
  }

  async function submitAction(formData: FormData) {
    const newName = formData.get('name') as string;
    setOptimisticName(newName);
    setError(false);

    try {
      const updatedName = await updateName(newName);
      setName(updatedName);
    } catch (err) {
      setError(true);
      setOptimisticName(name);
    }
  }

  return (
    <div>
      <div className="images-container">
        <img className='chat-avatar' src='https://cdn.hashnode.com/res/hashnode/image/upload/v1765334108586/aabd3f16-b175-4b1d-ae33-94f33e1b894a.png' alt="avatar" />
        <img className='chat-avatar' src='https://cdn.hashnode.com/res/hashnode/image/upload/v1765334174203/e8bef9ba-28b6-45e0-8f22-0fc1468e3219.png' alt="avatar" />
      </div>
      <div className="chat-container">
        <div className="chat-messages">
          <div>Ваше ім'я: {optimisticName}
            <span className="chat-status">
              {error ? <span className="error">Помилка ❌</span> :
                <>
                  {optimisticName === name ?
                    <span className="success">Оновлено ✓</span> :
                    <span className="pending">⏳ Оновлення...</span>}
                </>
              }
            </span>
          </div>
        </div>
        <form action={submitAction} className="chat-form">
          <div className="button-container">
            <input type='text'
              placeholder="Оновіть своє ім'я"
              className="chat-textarea"
              name="name"
              disabled={name !== optimisticName}
            />
            <button type="submit"
              className="chat-button"
              disabled={name !== optimisticName}>
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};