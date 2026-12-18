import { MobileMenu } from '@/components/shared/mobile-menu';
import {
  ListItem,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import {
  type Category,
  type Course,
  formatCoursePrice,
  getCategories,
  getCourses,
} from '@/lib/data';
import Link from 'next/link';

/** Desktop navigation bar populated with live course and category previews. */
async function Menu() {
  const [categories, courses] = await Promise.all([
    getCategories(),
    getCourses({ limit: 6 }),
  ]);
  const { results } = courses;

  return (
    <NavigationMenu className="hidden md:flex">
      <NavigationMenuList className="gap-2 lg:gap-4">
        <NavigationMenuItem>
          <NavigationMenuTrigger>Courses</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-96 gap-2 p-2 md:w-120 md:grid-cols-2 lg:w-xl">
              {results.length === 0 ? (
                <ListItem title="Explore Course Catalog" href="/courses">
                  Browse interactive courses across software, data, and AI.
                </ListItem>
              ) : (
                results.map((course: Course) => (
                  <ListItem
                    key={course.slug}
                    title={course.title}
                    href={`/courses/${course.slug}`}
                  >
                    {course.description ||
                      `Interactive lessons (${formatCoursePrice(course.price)})`}
                  </ListItem>
                ))
              )}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>Categories</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-80 gap-1 p-2">
              {categories.length === 0 ? (
                <ListItem title="All Learning Tracks" href="/courses">
                  Discover guided learning paths tailored to your goals.
                </ListItem>
              ) : (
                categories.map((category: Category) => (
                  <ListItem
                    key={category.slug}
                    href={`/courses?category=${category.slug}`}
                    title={category.name}
                  >
                    Explore courses and playable challenges in {category.name}.
                  </ListItem>
                ))
              )}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink
            className={navigationMenuTriggerStyle()}
            render={<Link href="/guides">Guides</Link>}
          />
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink
            className={navigationMenuTriggerStyle()}
            render={<Link href="/pricing">Pricing</Link>}
          />
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export { Menu, MobileMenu };
