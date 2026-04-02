let taskNum = +prompt('Выберите задание: 1 - Возраст, 2 - Время, 3 - Среднее число.')

switch (taskNum) {
    case 1:
        alert('Да кому важен возраст...')
        let strong = +prompt('Лучше введи сколько ты жмёшь:')

        if (strong > 0 && strong <= 10) {
            alert('Таракан');
        } else if (strong > 10 && strong <= 20) {
            alert('Тряпка');
        } else if (strong > 20 && strong <= 30) {
            alert('Пенсионер');
        } else if (strong > 30 && strong <= 40) {
            alert('Дрыщ');
        } else if (strong > 40 && strong <= 50) {
            alert('Слабак');
        } else if (strong > 50 && strong <= 60) {
            alert('Новичок');
        } else if (strong > 60 && strong <= 70) {
            alert('Делаешь успехи');
        } else if (strong > 70 && strong <= 80) {
            alert('Подаешь надежды');
        } else if (strong > 80 && strong <= 90) {
            alert('Потенциал есть');
        } else if (strong > 90 && strong <= 100) {
            alert('Хорош');
        } else if (strong > 100 && strong <= 150) {
            alert('Сигма');
        } else if (strong > 150) {
            alert('Гигачад');
        } else {
            alert('Значит тебя жмут самого');
        }

        break;

    case 2:
        let time = +prompt('Введите время (0-23):')

        switch (true) {
            case (time >= 1 && time <= 5):
                alert(`${time} ночи`)
                break;

            case (time >= 6 && time <= 11):
                alert(`${time} утра`)
                break;

            case (time === 12):
                alert(`12:00 Полдень`)
                break;

            case (time >= 13 && time <= 17):
                alert(`${time - 12} час(-а/-ов) часов дня`)
                break;

            case (time >= 18 && time <= 23):
                alert(`${time - 12} час(-а/-ов) вечера`)
                break;
            
            case (time === 0):
                alert(`0:00 Полночь`)
                break;

            default:
                alert('Введите корректное время от 0 до 23')
        }
        break;

    case 3:

        let a = +prompt('Введите первое число')
        let b = +prompt('Введите второе число')
        let c = +prompt('Введите третье число')

        let middle;

        if (
            (a > b && a < c) || (a < b && a > c)
        ) {
            middle = a;
        } else if (
            (b > a && b < c) || (b < a && b > c)
        ) {
            middle = b;
        } else {
            middle = c;
        }

        console.log(`Числа: ${a}, ${b}, ${c}`);
        console.log(`Среднее число: ${middle}`);

        alert(`Среднее число: ${middle}`);

        break;

    default:
        alert('Выберите задание от 1 до 3');
}