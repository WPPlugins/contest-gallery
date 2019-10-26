cgJsClass.gallery.views.fullscreen = {
    init:function () {


            this.initExitEventListener();

            jQuery(document).on('click', '.cg-center-image-fullscreen', function () {

                var gid = jQuery(this).attr('data-cg-gid');
                jQuery('html').css('background-color', 'white');
                var color = '';
                var colorTest1 = jQuery(this).css('backgroundColor');
                var colorTest = jQuery("mainCGdiv" + gid).parent().css('backgroundColor');
               /* jQuery("mainCGdiv" + gid).parent().click(function () {
                    var x = jQuery(this).css('backgroundColor');
                    hexc(x);
                    alert(color);
                })

                function hexc(colorval) {
                    var parts = colorval.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
                    delete(parts[0]);
                    for (var i = 1; i <= 3; ++i) {
                        parts[i] = parseInt(parts[i]).toString(16);
                        if (parts[i].length == 1) parts[i] = '0' + parts[i];
                    }
                    color = '#' + parts.join('');
                }*/

                cgJsClass.gallery.views.fullscreen.openFullScreen(gid);

                var order = cgJsData[gid].vars.openedGalleryImageOrder;

                cgJsClass.gallery.views.close(gid);
                cgJsClass.gallery.views.singleView.openAgain(gid, order);

            })


    },
    openFullScreen: function (gid) {

        cgJsClass.gallery.vars.fullscreen = true;

        var element = document.getElementById("mainCGdiv"+gid); // ein bestimmtes Element
        if(element.requestFullscreen) {
            //console.log('open fullscreen function 1');
            element.requestFullscreen();
            this.fullScreenCheck = true;
        } else if(element.mozRequestFullScreen) {
            //console.log('open fullscreen function 2');
            element.mozRequestFullScreen();
            this.fullScreenCheck = true;
        } else if(element.msRequestFullscreen) {
            // console.log('open fullscreen function 3');
            element.msRequestFullscreen();
            this.fullScreenCheck = true;
        } else if(element.webkitRequestFullscreen) {
            //console.log('open fullscreen function 4');
            element.webkitRequestFullscreen();
            this.fullScreenCheck = true;
        }
        else{
            alert("Your browser do not support full screen");
        }

        // if current Look already defined then this can be init
        if(cgJsData[gid].vars.currentLook=='row'){

            cgJsClass.gallery.rowLogic.init(jQuery,gid);
            return;
        }
        if(cgJsData[gid].vars.currentLook=='height'){

            cgJsClass.gallery.heightLogic.init(jQuery,gid);
            return;
        }
        if(cgJsData[gid].vars.currentLook=='thumb'){

            cgJsClass.gallery.thumbLogic.init(jQuery,gid);
            return;
        }

    },
    initExitEventListener: function () {

        document.addEventListener("fullscreenchange", function () {

            var state = document.fullScreen || document.mozFullScreen || document.webkitIsFullScreen;

            if(state == true || (window.fullScreen) ||
                (window.innerWidth == screen.width && window.innerHeight == screen.height)) {

            } else {
                cgJsClass.gallery.vars.fullscreen = false;
            }

        });

        document.addEventListener("mozfullscreenchange", function () {
            var state = document.fullScreen || document.mozFullScreen || document.webkitIsFullScreen;


            if(state == true || (window.fullScreen) ||
                (window.innerWidth == screen.width && window.innerHeight == screen.height)) {

            } else {
                cgJsClass.gallery.vars.fullscreen = false;
            }
        });

        document.addEventListener("webkitfullscreenchange", function () {
            var state = document.fullScreen || document.mozFullScreen || document.webkitIsFullScreen;


            if(state == true || (window.fullScreen) ||
                (window.innerWidth == screen.width && window.innerHeight == screen.height)) {

            } else {

                cgJsClass.gallery.vars.fullscreen = false;

            }
        });

        document.addEventListener("msfullscreenchange", function () {
            var state = document.fullScreen || document.mozFullScreen || document.webkitIsFullScreen;

            if(state == true || (window.fullScreen) ||
                (window.innerWidth == screen.width && window.innerHeight == screen.height)) {

            } else {
                cgJsClass.gallery.vars.fullscreen = false;
            }
        });

    }
}