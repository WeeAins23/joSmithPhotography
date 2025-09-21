// Blog header (News Ticker) //

// selects all of the blog-single classes
const blogSingleAll = document.querySelectorAll(".blog-updates .blog-single");

// variable for current active blog showing
let currentActive = 0;
// variable for total of blog-single classes
let totalBlog = blogSingleAll.length;
// variable to set the duration for each active class to 3000ms aka 3 seconds
let duration = 3000;

// this is so the previous active tag doesn't remain once the next one changes and doesn't try to display on top of each other
const removeAllActive = () => {
    blogSingleAll  .forEach((n) => {
        n.classList.remove("active");
    });
}

// function to change blog to current active aka the first blog-single and then work it's way through by adding 1
const changeBlog = () => {
    if(currentActive >= totalBlog - 1){
        currentActive = 0;
    } else {
        currentActive+= 1;
    }

    removeAllActive();
    blogSingleAll[currentActive].classList.add("active");
};

setInterval(changeBlog, duration);