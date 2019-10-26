cgJsClass.gallery.hover = {
    init: function ($) {

        // mit mouseenter und mouseleave machen!!!!! nicht mouseover und mouseout, da diese auf eventbubbling reagieren!!!!

        $(document).on("mouseenter", ".cg_show", function() {
            // hover starts code here

            var gid = $(this).attr('data-cg-gid');
            if(cgJsData[gid].options.general.ShowAlways!=1){
                $(this).find('.cg_gallery_info').fadeIn();
                $(this).find('.cg_gallery_info_title').fadeIn();
            }

        });

        $(document).on("mouseleave", ".cg_show", function() {
            // hover ends code here

            var gid = $(this).attr('data-cg-gid');
            if(cgJsData[gid].options.general.ShowAlways!=1){
                $('#mainCGallery'+gid).find('.cg_gallery_info').fadeOut();
                $('#mainCGallery'+gid).find('.cg_gallery_info_title').fadeOut();
            }

        });

/*
        // funktioniert besser als zwei getrennte events, erste fünktion ist für mouseover und zweite für mouseout!!!!
        $('.cg_show').hover(function() {

                var gid = $(this).attr('data-cg-gid');
                if(cgJsData[gid].options.general.ShowAlways!=1){
                    $(this).find('.cg_gallery_info').fadeIn();
                    $(this).find('.cg_gallery_info_title').fadeIn();
                }

            },
            function(){

                var gid = $(this).attr('data-cg-gid');
                if(cgJsData[gid].options.general.ShowAlways!=1){
                    $(this).find('.cg_gallery_info').fadeOut();
                    $(this).find('.cg_gallery_info_title').fadeOut();
                }

            }
        );*/

    },
    fadeOutDone: false
};