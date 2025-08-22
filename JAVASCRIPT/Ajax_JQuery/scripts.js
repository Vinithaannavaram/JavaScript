$(function(){

     $('.title').css('border','2px dashed');

    $('input[type="text"]').val("Wipro");

    $('p').css('background' , "#F54927")
   

    $('#show').on('click', function(){$('#box').fadeIn('slow');});
    $('#hide').on('click', function(){$('#box').fadeOut('400');});
    $('#fadeto').on('click', function(){$('#box').fadeTo('slow',0.5);});
    $('#slidder').on('click', function(){$('#panel').slideToggle('slow');});

     $('#animate').on('click',function(){
        $('#animBox').animate({ width:'300px',opacity:0.5},800,function(){
            $(this).animate({width:'100px',opacity:1},600);
        });
     });
     // .animate() where we can apply only numeric css propertoes(width,height,opacity)
     // we can also pass the duration and call back .animate(duration,callback)
});