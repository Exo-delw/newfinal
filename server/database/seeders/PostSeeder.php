<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Post;
use App\Models\User;
use Illuminate\Support\Str;

class PostSeeder extends Seeder
{
    public function run(): void
    {
        // Ensure we have a user to assign posts to
        $admin = User::first() ?? User::factory()->create([
            'name' => 'Stenar Editor',
            'email' => 'editor@stenar.com'
        ]);

        // 1. Featured Post (Hero Section Candidate)
        Post::create([
            'title' => 'Building Sustainable Infrastructure in Ethiopia',
            'slug' => 'building-sustainable-infrastructure-ethiopia',
            'excerpt' => 'How modern construction practices are shaping long-term infrastructure development across Ethiopia and East Africa.',
            'content' => '
                <p>Sustainable infrastructure is no longer a luxury—it is a necessity for rapidly growing economies like Ethiopia. At Stenar, we believe infrastructure should serve both present needs and future generations.</p>
                <h3>The Challenge of Urbanization</h3>
                <p>Over the past decade, Ethiopia has experienced significant urban expansion. This demands construction solutions that are <strong>efficient, durable, and environmentally responsible</strong>.</p>
                <h3>Our Approach</h3>
                <ul>
                    <li>Using locally sourced materials to reduce carbon footprint.</li>
                    <li>Implementing water management systems to prevent flooding.</li>
                    <li>Adopting smart technologies for precision engineering.</li>
                </ul>
                <p>Looking forward, Stenar continues to invest in research and innovation to contribute to national development.</p>
            ',
            'thumbnail' => 'posts/thumbnails/infra-1.jpg',
            'category' => 'Infrastructure',
            'is_featured' => true,
            'is_published' => true,
            'user_id' => $admin->id,
            'gallery' => ['posts/gallery/site-1.jpg', 'posts/gallery/site-2.jpg']
        ]);

        // 2. Another Featured Post
        Post::create([
            'title' => 'The Future of Logistics: Digital Transformation',
            'slug' => 'future-of-logistics-digital',
            'excerpt' => 'Exploring how AI and tracking technologies are revolutionizing the supply chain industry in 2025.',
            'content' => '<p>Logistics is the backbone of global trade. With the rise of AI, tracking shipments has never been easier...</p>',
            'category' => 'Technology',
            'is_featured' => true,
            'is_published' => true,
            'user_id' => $admin->id,
        ]);

        // 3. Regular Posts (Loop)
        $topics = [
            'Urban Development Trends',
            'Safety Standards on Construction Sites',
            'Quality Materials Matter',
            'Project Management Best Practices',
            'Green Energy Solutions',
            'Public-Private Partnerships'
        ];

        foreach ($topics as $index => $title) {
            Post::create([
                'title' => $title,
                'slug' => Str::slug($title),
                'excerpt' => "A deep dive into $title and why it matters for the future of Ethiopian business sectors.",
                'content' => "<p>Detailed analysis of <strong>$title</strong>. We explore the impact, the challenges, and the solutions provided by Stenar Trading.</p><p>Contact us for more information.</p>",
                'category' => $index % 2 == 0 ? 'Business' : 'Engineering',
                'is_featured' => false,
                'is_published' => true,
                'user_id' => $admin->id,
                'created_at' => now()->subDays($index), // Stagger dates
            ]);
        }
    }
} 