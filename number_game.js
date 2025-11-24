const media1 = window.matchMedia('(min-width: 1000px) and (max-width: 1300px)');
const media2 = window.matchMedia('(max-width: 999px)');
handleMediaChange1(media1);
handleMediaChange2(media2);
media1.addEventListener('change', handleMediaChange1);
media2.addEventListener('change', handleMediaChange2);

function handleMediaChange1(width1) {
    const main = document.querySelector('.main');
    if(width1.matches){
    if (main.classList.contains('offset-sm-3')) {
        main.classList.remove('offset-sm-3', 'col-sm-6');
        main.classList.add('offset-sm-2', 'col-sm-8');
    }  else{
        if(main.classList.contains('offset-sm-1')){
            main.classList.remove('offset-sm-1', 'col-sm-10');
            main.classList.add('offset-sm-2', 'col-sm-8');
            user_ball.classList.remove('col-sm-6');
            comp_ball.classList.remove('col-sm-6');
            user_ball.classList.add('col-sm-5');
            comp_ball.classList.add('offset-sm-2', 'col-sm-5');
            return;
        }
        main.classList.remove('offset-sm-2', 'col-sm-8');
        main.classList.add('offset-sm-3', 'col-sm-6');
    }
}
}
function handleMediaChange2(width2) {
    const main = document.querySelector('.main');
    const user_ball = document.querySelector('.ball_1');
    const comp_ball = document.querySelector('.ball_2');
    if(width2.matches){
    if (main.classList.contains('offset-sm-3')) {
        main.classList.remove('offset-sm-3', 'col-sm-6');
        main.classList.add('offset-sm-1', 'col-sm-10');
        user_ball.classList.remove('col-sm-5');
        comp_ball.classList.remove('offset-sm-2', 'col-sm-5');
        user_ball.classList.add('col-sm-6');
        comp_ball.classList.add('col-sm-6');
    }  else{
        if(main.classList.contains('offset-sm-2')){
            main.classList.remove('offset-sm-2', 'col-sm-8');
            main.classList.add('offset-sm-1', 'col-sm-10');
            user_ball.classList.remove('col-sm-5');
            comp_ball.classList.remove('offset-sm-2', 'col-sm-5');
            user_ball.classList.add('col-sm-6');
            comp_ball.classList.add('col-sm-6');
            return;
        }
        main.classList.remove('offset-sm-1', 'col-sm-10');
        main.classList.add('offset-sm-3', 'col-sm-6');        
        user_ball.classList.remove('col-sm-6');
        comp_ball.classList.remove('col-sm-6');
        user_ball.classList.add('col-sm-5');
        comp_ball.classList.add('offset-sm-2', 'col-sm-5');
    }
}
}

const username = getValidUsername("Enter your name:", 9, /^[a-zA-Zа-яА-ЯіІїЇєЄґҐ\s]+$/);
const username_label = document.querySelector('.labels');
username_label.firstElementChild.textContent = username;
const user_ball = document.querySelector('.ball_1');
const comp_ball = document.querySelector('.ball_2');
const user_ball_label = document.querySelector('.ball_1 p');
const comp_ball_label = document.querySelector('.ball_2 p');
const play_btn = document.getElementById('play_btn');
const reset_btn = document.getElementById('reset_btn');
const result = document.querySelector('.result');
play_btn.addEventListener('click', () => play());
reset_btn.addEventListener('click', () => reset());

function getValidUsername(message, maxLength, pattern) {
    let username;
    do {
        username = prompt(message, 'User');
        if (username === null) {
            username = 'User';
            break;
        }
        if (username.length > maxLength) {
            alert(`Max amount of symbols is ${maxLength}!`);
            continue;
        }
        if (pattern && !pattern.test(username)) {
            alert(`Banned symbols! Only Latin and Cyrillic alphabets are allowed`);
            continue;
        }
        break;
    } while (true);
    return username;
}
function play(){
    const score = document.querySelectorAll('.scoreboard p');
    const user_score_el = score[0];
    const comp_score_el = score[2];
    let user_score = parseInt(user_score_el.textContent);
    let comp_score = parseInt(comp_score_el.textContent);
    const user_res = Math.floor(Math.random() * 9 + 1);
    const comp_res = Math.floor(Math.random() * 9 + 1);
    user_ball.classList.add('ball_1_shake');
    comp_ball.classList.add('ball_2_shake');
    setTimeout(() => {
        user_ball.classList.remove('ball_1_shake');
        comp_ball.classList.remove('ball_2_shake');
        user_ball_label.textContent = user_res;
        comp_ball_label.textContent = comp_res;
        if(!user_ball_label.classList.contains('opacity_100')){
            user_ball_label.classList.add('opacity_100');
            comp_ball_label.classList.add('opacity_100');
        }
        if(user_res>comp_res){
            user_score++;
            user_score_el.textContent = user_score;
        } 
        else {
            if(user_res<comp_res)
                comp_score++;
                comp_score_el.textContent = comp_score;
        }
        if_game_ends(user_score, comp_score);
    }, 1000);
}
function if_game_ends(user_score, comp_score){
    if(user_score==3){
        result.firstElementChild.textContent = 'You are beat computer*wow*';
        result.classList.add('opacity_100');
        play_btn.disabled = true;
    }
    if(comp_score==3){
        result.classList.add('opacity_100');
        play_btn.disabled = true;
    }
}
function reset(){
    const score = document.querySelectorAll('.scoreboard p');
    const user_score_el = score[0];
    const comp_score_el = score[2];
    user_score_el.textContent = '0';
    comp_score_el.textContent = '0';
    if(user_ball_label.classList.contains('opacity_100')){
        user_ball_label.classList.remove('opacity_100');
        comp_ball_label.classList.remove('opacity_100');
    }
    if(result.classList.contains('opacity_100')){
        result.classList.remove('opacity_100');
    }
    play_btn.disabled = false;
}