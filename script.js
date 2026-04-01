/**
 * AI知识科普 - 交互脚本
 * 实现导航高亮、平滑滚动等功能
 */

document.addEventListener('DOMContentLoaded', function() {
    // 获取所有导航链接和章节
    const tocLinks = document.querySelectorAll('.toc-link');
    const sections = document.querySelectorAll('section[id]');
    const sidebar = document.querySelector('.sidebar');

    /**
     * 更新导航高亮状态
     */
    function updateActiveNav() {
        let currentSection = '';

        // 找到当前可见的章节
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            // 当章节顶部进入视口顶部 100px 范围内时，视为当前章节
            if (rect.top <= 150) {
                currentSection = section.getAttribute('id');
            }
        });

        // 更新导航链接的激活状态
        tocLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    }

    /**
     * 平滑滚动到指定章节
     */
    function smoothScroll(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            // 计算目标位置（考虑顶部偏移）
            const headerOffset = 20;
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            // 执行平滑滚动
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // 更新URL哈希（不触发默认滚动）
            history.pushState(null, null, targetId);
        }
    }

    /**
     * 处理滚动事件（带防抖）
     */
    let scrollTimeout;
    function handleScroll() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(updateActiveNav);
    }

    // 绑定导航链接点击事件
    tocLinks.forEach(link => {
        link.addEventListener('click', smoothScroll);
    });

    // 绑定滚动事件
    window.addEventListener('scroll', handleScroll, { passive: true });

    // 初始化时更新一次导航状态
    updateActiveNav();

    /**
     * 移动端侧边栏折叠功能
     */
    function initMobileSidebar() {
        // 检查是否为移动设备
        const isMobile = window.innerWidth <= 1024;

        if (isMobile && sidebar) {
            // 创建折叠按钮
            const toggleBtn = document.createElement('button');
            toggleBtn.className = 'sidebar-toggle';
            toggleBtn.innerHTML = '☰ 目录';
            toggleBtn.style.cssText = `
                display: block;
                width: 100%;
                padding: 12px;
                margin-bottom: 16px;
                background: #f8f9fa;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                cursor: pointer;
                font-size: 14px;
                font-weight: 500;
            `;

            // 插入按钮到侧边栏顶部
            sidebar.insertBefore(toggleBtn, sidebar.firstChild);

            // 获取目录内容
            const toc = sidebar.querySelector('.toc');
            if (toc) {
                // 默认折叠
                toc.style.display = 'none';

                // 切换折叠状态
                toggleBtn.addEventListener('click', function() {
                    const isHidden = toc.style.display === 'none';
                    toc.style.display = isHidden ? 'block' : 'none';
                    toggleBtn.innerHTML = isHidden ? '✕ 收起目录' : '☰ 目录';
                });
            }
        }
    }

    // 初始化移动端侧边栏
    initMobileSidebar();

    /**
     * 代码块复制功能
     */
    function initCodeCopy() {
        const codeBlocks = document.querySelectorAll('.skill-install code');

        codeBlocks.forEach(code => {
            const wrapper = code.parentElement;

            // 创建复制按钮
            const copyBtn = document.createElement('button');
            copyBtn.className = 'copy-btn';
            copyBtn.innerHTML = '复制';
            copyBtn.style.cssText = `
                position: absolute;
                top: 8px;
                right: 8px;
                padding: 4px 12px;
                background: rgba(255, 255, 255, 0.1);
                border: 1px solid rgba(255, 255, 255, 0.2);
                border-radius: 4px;
                color: #e5e7eb;
                font-size: 12px;
                cursor: pointer;
                transition: all 0.2s ease;
            `;

            // 设置相对定位
            wrapper.style.position = 'relative';
            wrapper.appendChild(copyBtn);

            // 复制功能
            copyBtn.addEventListener('click', async function() {
                const text = code.textContent;

                try {
                    await navigator.clipboard.writeText(text);
                    copyBtn.innerHTML = '已复制!';
                    copyBtn.style.background = 'rgba(5, 150, 105, 0.3)';

                    setTimeout(() => {
                        copyBtn.innerHTML = '复制';
                        copyBtn.style.background = 'rgba(255, 255, 255, 0.1)';
                    }, 2000);
                } catch (err) {
                    console.error('复制失败:', err);
                    copyBtn.innerHTML = '失败';

                    setTimeout(() => {
                        copyBtn.innerHTML = '复制';
                    }, 2000);
                }
            });

            // 悬停效果
            copyBtn.addEventListener('mouseenter', function() {
                this.style.background = 'rgba(255, 255, 255, 0.2)';
            });

            copyBtn.addEventListener('mouseleave', function() {
                if (this.innerHTML !== '已复制!') {
                    this.style.background = 'rgba(255, 255, 255, 0.1)';
                }
            });
        });
    }

    // 初始化代码复制功能
    initCodeCopy();

    /**
     * 表格行号添加（可选功能）
     */
    function addTableRowNumbers() {
        const tables = document.querySelectorAll('.data-table tbody');

        tables.forEach(tbody => {
            const rows = tbody.querySelectorAll('tr');
            rows.forEach((row, index) => {
                row.setAttribute('data-row', index + 1);
            });
        });
    }

    addTableRowNumbers();

    /**
     * 打印优化
     */
    function initPrintOptimization() {
        window.addEventListener('beforeprint', function() {
            // 打印前展开所有折叠内容
            const toc = document.querySelector('.toc');
            if (toc) {
                toc.style.display = 'block';
            }
        });
    }

    initPrintOptimization();

    console.log('🎓 AI知识科普页面已加载完成');
    console.log('📖 包含章节:', sections.length);
    console.log('🔗 导航链接:', tocLinks.length);
});
