'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb as BsBreadcrumb } from 'react-bootstrap';

const Breadcrumb = () => {
    const pathname = usePathname();
    const pathSegments = pathname.split('/').filter(segment => segment);

    // Don't show breadcrumbs on the homepage
    if (pathSegments.length === 0) {
        return null;
    }

    return (
        <BsBreadcrumb listProps={{ className: "mb-0" }}>
            <BsBreadcrumb.Item linkAs={Link} href="/">
                Home
            </BsBreadcrumb.Item>
            {pathSegments.map((segment, index) => {
                let href = '/' + pathSegments.slice(0, index + 1).join('/');
                const isLast = index === pathSegments.length - 1;
                const title = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');

                // If the segment is 'services', link to the homepage anchor
                if (segment.toLowerCase() === 'services') {
                    href = '/#services';
                }

                return (
                    <BsBreadcrumb.Item
                        key={href}
                        linkAs={Link}
                        href={href}
                        active={isLast}
                    >
                        {title}
                    </BsBreadcrumb.Item>
                );
            })}
        </BsBreadcrumb>
    );
};

export default Breadcrumb;
