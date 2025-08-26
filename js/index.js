$(function () {
    $('.sideheader nav>p').click(function () {
        $('.event').addClass('active')
    })

    $('.btn').on('click', function () {
        $('.event').removeClass('active');
    });

})

