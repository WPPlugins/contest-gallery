<?php

if(!function_exists('contest_gal1ery_order_summary')){
    function contest_gal1ery_order_summary($atts){

        // PLUGIN VERSION CHECK HERE

        contest_gal1ery_db_check();

        if(is_admin()){
            return '';
        }

        $shortcode_name = 'cg_order_summary';

        // PLUGIN VERSION CHECK HERE --- END

        global $wp_version;
        $sanitize_textarea_field = ($wp_version<4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';

        wp_enqueue_style( 'cg_v10_css_cg_gallery', plugins_url('/../v10/v10-css-min/cg_gallery.min.css', __FILE__), false, cg_get_version_for_scripts() );
        wp_enqueue_script( 'cg_v10_js_cg_gallery', plugins_url( '/../v10/v10-js-min/cg_gallery.min.js', __FILE__ ), array('jquery'), cg_get_version_for_scripts());
        wp_localize_script( 'cg_v10_js_cg_gallery', 'post_cg_pro_version_info_recognized_wordpress_ajax_script_function_name', array(
            'cg_pro_version_info_recognized_ajax_url' => admin_url( 'admin-ajax.php' )
        ));
        wp_localize_script( 'cg_v10_js_cg_gallery', 'post_cg_registry_wordpress_ajax_script_function_name', array(
            'cg_registry_ajax_url' => admin_url( 'admin-ajax.php' )
        ));

        wp_localize_script( 'cg_v10_js_cg_gallery', 'post_cg_ecommerce_download_sale_order_wordpress_ajax_script_function_name', array(
            'cg_ecommerce_download_sale_order_ajax_url' => admin_url( 'admin-ajax.php' )
        ));

	    wp_localize_script( 'cg_v10_js_cg_gallery', 'post_cg_set_frontend_cookie_wordpress_ajax_script_function_name', array(
		    'cg_set_frontend_cookie_ajax_url' => admin_url( 'admin-ajax.php' )
	    ));

        ob_start();
	    echo "<pre class='cg_main_pre  cg_10 cg_20' >";
	        include(__DIR__.'/../v10/v10-frontend/ecommerce/ecommerce-show-order-frontend.php');
	    echo "</pre>";
	    $contest_gal1ery_users_registry = ob_get_clean();

        return $contest_gal1ery_users_registry;

    }
}

?>