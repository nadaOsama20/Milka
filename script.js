var tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".two",
        start: "0% 95%",
        end: "80% 60%",
        scrub: true
    }
})

tl.to("#img6", {
    top: "145%",
    left: "77%",
    width: "30%",
    rotate: "-30deg"
}, 'img6')

tl.to("#img5", {
    top: "135%",
    rotate: "0dag",
    left: "85%",
    width: "12%"
}, 'img6')

tl.to("#img2", {
    top: "114%",
    rotate: "100deg",
    left: "5%",
    width: "5%"

}, 'img6')
tl.to("#img3", {
    top: "125%",
    rotate: "100deg",
    left: "83%",
    width: "12%"

}, 'img6')
tl.to("#img4", {
    top: "163%",
    rotate: "60deg",
    left: "70%",
    width: "5%"

}, 'img6')

var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".three",
        start: "0% 95%",
        end: "20% 50%",
        scrub: true
    }
})

tl2.to("#img6 ", {
    top: "240%",
    left: "50%",
    width: "30%",
    rotate: "0deg"
}, 'img6')