import React, { useState } from "react";
import Avatar from "./Avatar.tsx";

const Stats = () => {
    const [followers, setFollowers] = useState<number>(1000);
    const LEFT_BUTTON = 0;
    const RIGHT_BUTTON = 2;

    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        event.preventDefault(); // тут мы кго отключаем Не выполняет стандартное поведение для мыши при нажатии правой кнопки мыши, которое открывает контекстное меню.

        if (event.button === RIGHT_BUTTON) {

            setFollowers(prev => prev + 1); // увеличиваем на 1
        } else if (event.button === LEFT_BUTTON) {

            setFollowers(prev => Math.max(prev - 1, 0)); // уменьшаем на 1
        }
    };

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar />
                <p>Name:</p>
            </div>
            <div className={'stats'}>
                <div
                    onMouseDown={handleClick} // передаем функцмю в if на клик правой кнопкой и срабатывает при нажатии кнопки
                    onContextMenu={(event) => event.preventDefault()}// срабатывает при отпускании правой кнопки и мы его тоже жолжны отключить
                    style={{ cursor: 'pointer', userSelect: 'none' }}
                >
                    Followers: {followers}
                </div>
                <div>Following: 1000</div>
            </div>
        </div>
    );
};

export default Stats;
