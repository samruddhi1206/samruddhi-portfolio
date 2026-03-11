export const slideUp = (delay) => {
    return {
        initial: {
            y:50,
            opacity:0,
        },
        animate: {
            y:0,
            opacity: 1,
            transition: {
            duration: 0.5,
            delay: delay,
        }
        },
        
    }
}

export const slideBottom = (delay) => {
    return {
        initial: {
            y: -100,
            opacity:0,
        },
        animate: {
            y:0,
            opacity: 1,
            transition: {
            duration: 0.5,
            delay: delay,
        }
        },
        
    }
}


export const fadeUp = (delay) => {
    return{
        hidden: {
            opacity: 0,
            y: 100,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                delay: delay,
            }
        }
    }
}

export const fadeLeft = (delay) => {
    return{
        hidden: {
            opacity: 0,
            x: 100,
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 1,
                delay: delay,
            }
        }
    }
}

export const fadeRight = (delay) => {
    return{
        hidden: {
            opacity: 0,
            x: -100,
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 1,
                delay: delay,
            }
        }
    }
}

