$(document).ready(function () {
    $('.menu-button').click(function () {
        $(this).toggleClass('open');
        $('.menu').toggleClass('open');
        $('.menu-bg').toggleClass('cover');
    });
});

const splash=document.querySelector('.splash');

document.addEventListener('DOMContentLoaded', (e)=>{
    setTimeout(()=>{
    splash.classList.add('display-none');
    }, 2000);
});

$(document).ready(function () {

    //------------------------------------
    // show hide each itme
    //------------------------------------

    $('.item').click(function () {
        $(this).toggleClass('active');
    });

    //---------------------------
    // setup show hide all button
    //---------------------------
    $("#showhide").click(function () {

        $('.item').toggleClass('active');
    });
});
$(document).ready(function () {   
     $('#image1').click(function () {
//        $('.infopanel').toggle(2000);     
        $(this).toggleClass("bigger");
    });
    
});
$(document).ready(function () {   
     $('#image2').click(function () {
//        $('.infopanel').toggle(2000);     
        $(this).toggleClass("bigger");
    });
    
});
$(document).ready(function () {   
     $('#image3').click(function () {
//        $('.infopanel').toggle(2000);     
        $(this).toggleClass("bigger");
    });
    
});
$(document).ready(function () {   
     $('#image4').click(function () {
//        $('.infopanel').toggle(2000);     
        $(this).toggleClass("bigger");
    });
    
});
$(document).ready(function () {   
     $('#image5').click(function () {
//        $('.infopanel').toggle(2000);     
        $(this).toggleClass("bigger");
    });
    
});
$(document).ready(function () {   
     $('#image6').click(function () {
//        $('.infopanel').toggle(2000);     
        $(this).toggleClass("bigger");
    });
    
});
$(document).ready(function () {   
     $('#image7').click(function () {
//        $('.infopanel').toggle(2000);     
        $(this).toggleClass("bigger");
    });
    
});
$(document).ready(function () {
    $(function () {
        $("#my-special-div").draggable();
    });   
});
$(document).ready(function () {
    $(function () {
        $("#my-special-div2").draggable();
    });   
});
$(document).ready(function () {
    $(function () {
        $("#my-special-div3").draggable();
    });   
});
$(document).ready(function () {
    $(function () {
        $("#my-special-div4").draggable();
    });   
});
$(document).ready(function () {
    $(function () {
        $("#my-special-div5").draggable();
    });   
});
$(document).ready(function () {
    $(function () {
        $("#my-special-div6").draggable();
    });   
});
$(document).ready(function () {
    $(function () {
        $("#my-special-div7").draggable();
    });   
});
$(document).ready(function () {
    $(function () {
        $("#my-special-div8").draggable();
    });   
});
$(document).ready(function () {
    $(function () {
        $("#my-special-div9").draggable();
    });   
});
$(document).ready(function () {
    $(function () {
        $("#my-special-div10").draggable();
    });   
});
$(document).ready(function () {
    $(function () {
        $("#my-special-div11").draggable();
    });   
});
$(document).ready(function () {
    $(function () {
        $("#my-special-div12").draggable();
    });   
});