<?php
defined( 'ABSPATH' ) || exit;

const NG_PURE_DEFAULT_FOOD_LICENSE = '21326246000132';
const NG_PURE_FOOD_VIDEO = 'https://youtu.be/Rx-J92ukrZ8';
const NG_PURE_INSTAGRAM = 'https://www.instagram.com/ngpure.food/';

function ng_pure_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'woocommerce' );
}
add_action( 'after_setup_theme', 'ng_pure_setup' );

function ng_pure_styles() {
    $version = wp_get_theme()->get( 'Version' );
    wp_enqueue_style( 'ng-pure-fonts', 'https://fonts.googleapis.com/css2?family=Inria+Serif:wght@400;700&family=Playfair+Display:ital,wght@0,500;0,600;1,400&family=Prociono&display=swap', array(), null );
    wp_enqueue_style( 'ng-pure', get_stylesheet_uri(), array( 'ng-pure-fonts' ), $version );
    $is_story = is_page_template( 'page-our-story.php' ) || is_page( array( 'our-story', 'about-us' ) );
    if ( $is_story ) {
        wp_enqueue_style( 'ng-pure-about', get_theme_file_uri( '/about.css' ), array( 'ng-pure' ), $version );
    }
    if ( is_front_page() || $is_story ) {
        wp_enqueue_style( 'ng-pure-motion', get_theme_file_uri( '/motion.css' ), array( 'ng-pure' ), $version );
    }
    wp_enqueue_script( 'ng-pure-motion', get_theme_file_uri( '/motion.js' ), array(), $version, true );
}
add_action( 'wp_enqueue_scripts', 'ng_pure_styles' );

function ng_pure_customize( $customizer ) {
    $defaults = array(
        'food_license' => NG_PURE_DEFAULT_FOOD_LICENSE,
        'food_video'   => NG_PURE_FOOD_VIDEO,
        'instagram'    => NG_PURE_INSTAGRAM,
    );
    $customizer->add_section( 'ng_pure_homepage', array( 'title' => __( 'NG Pure homepage', 'ng-pure' ) ) );
    foreach ( array(
        'pepper_product' => array( 'Black pepper WooCommerce product ID', 'absint', 'number' ),
        'cardamom_product' => array( 'Cardamom WooCommerce product ID', 'absint', 'number' ),
        'cloves_product' => array( 'Cloves WooCommerce product ID', 'absint', 'number' ),
        'bay-leaves_product' => array( 'Bay leaves WooCommerce product ID', 'absint', 'number' ),
        'pepper_delivery_note' => array( 'Black pepper delivery note', 'sanitize_text_field', 'text' ),
        'food_license'   => array( 'Verified FSSAI licence number', 'sanitize_text_field', 'text' ),
        'food_video'     => array( 'Why FSSAI Matters? — YouTube or MP4 URL', 'esc_url_raw', 'url' ),
        'food_document'  => array( 'Food safety document URL', 'esc_url_raw', 'url' ),
        'instagram'      => array( 'Instagram profile URL', 'esc_url_raw', 'url' ),
        'facebook'       => array( 'Facebook profile URL', 'esc_url_raw', 'url' ),
        'youtube'        => array( 'YouTube channel URL', 'esc_url_raw', 'url' ),
    ) as $setting => $args ) {
        $key = 'ng_pure_' . $setting;
        $customizer->add_setting( $key, array(
            'default'           => $defaults[ $setting ] ?? '',
            'sanitize_callback' => $args[1],
        ) );
        $customizer->add_control( $key, array(
            'section' => 'ng_pure_homepage',
            'label'   => $args[0],
            'type'    => $args[2],
        ) );
    }
}
add_action( 'customize_register', 'ng_pure_customize' );

function ng_pure_page_url( $slug, $fallback ) {
    $page = get_page_by_path( $slug );
    return $page && 'publish' === get_post_status( $page ) ? get_permalink( $page ) : $fallback;
}

function ng_pure_action( $url, $label, $color ) {
    return sprintf(
        '<a class="button has-arrow %s" href="%s">%s</a>',
        esc_attr( $color ),
        esc_url( $url ),
        esc_html( $label )
    );
}

function ng_pure_testimonials() {
    $reviews = get_comments( array(
        'post_type' => 'product', 'post_status' => 'publish', 'status' => 'approve',
        'type' => 'review', 'parent' => 0, 'number' => 8,
    ) );
    $cards = '';
    foreach ( $reviews as $review ) {
        if ( post_password_required( $review->comment_post_ID ) || ! trim( $review->comment_content ) ) {
            continue;
        }
        $cards .= sprintf(
            '<figure class="review"><blockquote>%s</blockquote><figcaption>%s<span><strong>%s</strong><br>%s</span></figcaption></figure>',
            esc_html( wp_strip_all_tags( $review->comment_content ) ),
            get_avatar( $review, 46, '', '', array( 'loading' => 'lazy' ) ),
            esc_html( get_comment_author( $review ) ),
            esc_html( get_the_title( $review->comment_post_ID ) )
        );
    }
    return $cards;
}

function ng_pure_render_homepage( $is_story = false ) {
    $story_url = ng_pure_page_url( 'our-story', ng_pure_page_url( 'about-us', '' ) );
    if ( $is_story ) {
        $story_url = get_permalink();
    }
    $home = home_url( '/' );
    $shop = $home . '#shop';
    $cart = $shop;
    $cards = array();
    $has_store = function_exists( 'wc_get_product' );
    if ( $has_store ) {
        $shop = wc_get_page_permalink( 'shop' ) ?: $shop;
        $cart = wc_get_cart_url() ?: $shop;
    }
    foreach ( array( 'pepper' => 'wayanadan-black-pepper', 'cardamom' => 'cardamom', 'cloves' => 'cloves', 'bay-leaves' => 'bay-leaves' ) as $key => $slug ) {
        $product = false;
        if ( $has_store ) {
            $id = absint( get_theme_mod( 'ng_pure_' . $key . '_product' ) );
            if ( ! $id ) {
                $page = get_page_by_path( $slug, OBJECT, 'product' );
                $id = $page ? $page->ID : 0;
            }
            $product = $id ? wc_get_product( $id ) : false;
            if ( $product && ( 'publish' !== $product->get_status() || ! $product->is_visible() ) ) {
                $product = false;
            }
        }
        $url = $product ? $product->get_permalink() : '';
        $price_html = $product ? wp_kses_post( $product->get_price_html() ) : '';
        $can_add = $product && $product->is_type( 'simple' ) && $product->is_purchasable() && $product->is_in_stock();
        // The first gallery photo is the alternate, styled product shot.
        $gallery_ids = $product ? $product->get_gallery_image_ids() : array();
        $cards[ $key . '-hover' ] = ! empty( $gallery_ids[0] )
            ? wp_get_attachment_image( $gallery_ids[0], 'woocommerce_thumbnail', false, array(
                'class' => 'product-hover-photo',
                'alt' => '',
                'aria-hidden' => 'true',
                'loading' => 'lazy',
            ) )
            : '';
        $cards[ $key . '-link' ] = $url ? 'href="' . esc_url( $url ) . '"' : '';
        $cards[ $key . '-price' ] = $price_html ? '<p class="price">' . $price_html . '</p>' : '';
        $cards[ $key . '-buy' ] = $product
            ? ng_pure_action( $can_add ? $product->add_to_cart_url() : $url, $can_add ? 'Add To Cart' : 'View Product', 'yellow' )
            : '<button type="button" class="button yellow" disabled>Coming soon</button>';
        if ( 'pepper' === $key ) {
            $product_url = $url ?: $home . '#pepper';
            $price = $price_html;
        }
    }
    $delivery_note = get_theme_mod( 'ng_pure_pepper_delivery_note' );
    $feature_price = $price ? '<span class="feature-price">' . $price . '</span>' : '';
    if ( $price && $delivery_note ) {
        $feature_price .= ' <span class="feature-delivery">' . esc_html( $delivery_note ) . '</span>';
    }
    $license = get_theme_mod( 'ng_pure_food_license', NG_PURE_DEFAULT_FOOD_LICENSE );
    $video_url = esc_url( get_theme_mod( 'ng_pure_food_video', NG_PURE_FOOD_VIDEO ), array( 'http', 'https' ) );
    $poster = esc_url( get_theme_file_uri( '/assets/safety-video.svg' ) );
    $video = $video_url
        ? '<button type="button" class="safety-photo-frame" data-video="' . $video_url . '" aria-label="Play Why FSSAI Matters?">'
        : '<button type="button" class="safety-photo-frame" disabled title="Video coming soon" aria-label="Why FSSAI Matters? Video coming soon">';
    $video .= '<img class="safety-photo" src="' . $poster . '" width="516" height="252" loading="lazy" alt=""></button>';
    $document = esc_url( get_theme_mod( 'ng_pure_food_document', get_theme_file_uri( '/assets/fssai-redacted.pdf' ) ), array( 'http', 'https' ) );
    $instagram = get_theme_mod( 'ng_pure_instagram', NG_PURE_INSTAGRAM );
    $slots = $cards + array(
        'testimonials'  => $is_story ? '' : ng_pure_testimonials(),
        'founders-photo' => $is_story && has_post_thumbnail()
            ? get_the_post_thumbnail( get_queried_object_id(), 'full', array( 'class' => 'founders-photo', 'loading' => 'lazy' ) )
            : '',
        'home-active'   => $is_story ? '' : ' aria-current="page"',
        'story-active'  => $is_story ? ' aria-current="page"' : '',
        'assets'        => esc_url( get_theme_file_uri( '/assets' ) ),
        'home'          => esc_url( $home ),
        'story'         => esc_url( $story_url ?: $home . '#story' ),
        'learn'         => esc_url( $story_url ?: $home . '#values' ),
        'recipes'       => esc_url( ng_pure_page_url( 'recipes', ng_pure_page_url( 'recipe', $home . '#journey' ) ) ),
        'contact'       => esc_url( ng_pure_page_url( 'contact', $home . '#contact' ) ),
        'shop'          => esc_url( $shop ),
        'cart'          => esc_url( $cart ),
        'product'       => esc_url( $product_url ),
        'buy'           => $cards['pepper-buy'],
        'feature-price' => $feature_price ? '<span class="feature-pricing">' . $feature_price . '</span>' : '',
        'license'       => $license ? '<p class="seal-license">Registration No. ' . esc_html( $license ) . '</p>' : '',
        'safety-video'  => $video,
        'document'      => $document
            ? sprintf( '<a class="button red has-arrow safety-document" href="%s" target="_blank" rel="noopener noreferrer" aria-label="View Document — FSSAI registration certificate (opens in a new tab)">View Document</a>', $document )
            : '<button type="button" class="button red has-arrow safety-document" disabled title="FSSAI licence document pending" aria-label="View Document — FSSAI licence pending">View Document</button>',
        'instagram'     => $instagram ? '<a class="button red has-arrow" href="' . esc_url( $instagram ) . '" target="_blank" rel="noopener noreferrer">See More On Instagram</a>' : '',
    );
    $slots['footer-license'] = $license ? 'Reg. no. ' . esc_html( $license ) : '';
    foreach ( array( 'facebook', 'instagram', 'youtube' ) as $network ) {
        $url = 'instagram' === $network ? $instagram : get_theme_mod( 'ng_pure_' . $network );
        $slots[ $network . '-link' ] = $url ? 'href="' . esc_url( $url ) . '" target="_blank" rel="noopener noreferrer"' : '';
    }
    $replacements = array();
    foreach ( $slots as $key => $value ) {
        $replacements[ '{{' . $key . '}}' ] = $value;
    }
    // The bundled template is trusted markup. Values are escaped at their point of insertion above.
    $file = $is_story ? 'about' : 'home';
    $markup = file_get_contents( get_theme_file_path( "/template-parts/$file.html" ) );
    foreach ( array( 'site-header', 'site-footer', 'values-section', 'social-section' ) as $part ) {
        $partial = file_get_contents( get_theme_file_path( "/template-parts/$part.html" ) );
        $markup = str_replace( '{{' . $part . '}}', $partial, $markup );
    }
    echo strtr( $markup, $replacements );
}
