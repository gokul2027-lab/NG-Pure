<?php
defined( 'ABSPATH' ) || exit;
get_header();
?>
<header class="shell"><p><a href="<?php echo esc_url( home_url( '/' ) ); ?>">← <?php bloginfo( 'name' ); ?></a></p></header>
<main class="shell">
    <?php woocommerce_content(); ?>
</main>
<?php get_footer(); ?>
